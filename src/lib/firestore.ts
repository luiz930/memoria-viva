"use client";

import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  onSnapshot,
  type Query,
  updateDoc,
  where
} from "@firebase/firestore";
import { localHistoricalRecords } from "@/data/historical-records";
import { memorialStories } from "@/data/stories";
import { timelineEvents } from "@/data/timeline";
import type {
  HistoricalRecord,
  HistoricalRecordDraft,
  MemorialStory,
  RecordValidation,
  SafeImportItem,
  SafeImportJob,
  SafeImportSourceType,
  TimelineEvent,
  VisitorMessage
} from "@/types/memorial";
import { getFirebaseDb } from "./firebase";

function normalizeDate(value: unknown) {
  if (value && typeof value === "object" && "toDate" in value && typeof value.toDate === "function") {
    return value.toDate().toISOString();
  }

  if (typeof value === "string") {
    return value;
  }

  return new Date().toISOString();
}

function createRecordId(record: Pick<HistoricalRecord, "fullName" | "birthDate" | "sourceUrl">) {
  const raw = `${record.fullName}-${record.birthDate}-${record.sourceUrl}`
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

  return raw || crypto.randomUUID();
}

function normalizeRecord(data: Record<string, unknown>, id: string): HistoricalRecord {
  return {
    id,
    fullName: String(data.fullName || ""),
    birthDate: String(data.birthDate || ""),
    birthPlace: String(data.birthPlace || ""),
    deathDate: String(data.deathDate || ""),
    deathPlace: String(data.deathPlace || ""),
    persecutedGroup: (data.persecutedGroup || "Judeus") as HistoricalRecord["persecutedGroup"],
    shortBio: String(data.shortBio || ""),
    sourceName: String(data.sourceName || data.sourceTitle || "Fonte historica"),
    sourceUrl: String(data.sourceUrl || ""),
    photoUrl: String(data.photoUrl || ""),
    recordType: data.recordType === "survivor" ? "survivor" : "victim",
    isVerified: Boolean(data.isVerified),
    importMethod:
      data.importMethod === "csv" || data.importMethod === "external_link" || data.importMethod === "manual"
        ? data.importMethod
        : "manual",
    createdAt: normalizeDate(data.createdAt),
    updatedAt: normalizeDate(data.updatedAt)
  };
}

export function validateHistoricalRecord(
  record: Partial<HistoricalRecordDraft>,
  existingRecords: HistoricalRecord[] = []
): RecordValidation {
  const errors: string[] = [];

  if (!record.fullName?.trim()) errors.push("fullName obrigatorio");
  if (!record.persecutedGroup?.trim()) errors.push("persecutedGroup obrigatorio");
  if (!record.sourceName?.trim()) errors.push("sourceName obrigatorio");
  if (!record.sourceUrl?.trim()) errors.push("sourceUrl obrigatorio");
  if (!record.recordType?.trim()) errors.push("recordType obrigatorio");
  if (record.recordType && !["victim", "survivor"].includes(record.recordType)) {
    errors.push("recordType deve ser victim ou survivor");
  }

  const duplicate = existingRecords.some((existing) => {
    return (
      existing.fullName.trim().toLowerCase() === record.fullName?.trim().toLowerCase() &&
      existing.birthDate.trim().toLowerCase() === (record.birthDate || "").trim().toLowerCase() &&
      existing.sourceUrl.trim().toLowerCase() === record.sourceUrl?.trim().toLowerCase()
    );
  });

  if (duplicate) {
    errors.push("possivel duplicata");
  }

  return {
    valid: errors.length === 0,
    errors,
    duplicate
  };
}

export async function getHistoricalRecords(options: { verifiedOnly?: boolean } = {}): Promise<HistoricalRecord[]> {
  const db = getFirebaseDb();
  const verifiedOnly = options.verifiedOnly ?? true;

  if (!db) {
    return localHistoricalRecords.filter((record) => !verifiedOnly || record.isVerified);
  }

  const recordsQuery = verifiedOnly
    ? query(collection(db, "historicalRecords"), where("isVerified", "==", true), orderBy("createdAt", "desc"))
    : query(collection(db, "historicalRecords"), orderBy("createdAt", "desc"));

  const snapshot = await getDocs(recordsQuery);
  return snapshot.docs.map((item) => normalizeRecord(item.data(), item.id));
}

export function listenHistoricalRecords(
  callback: (records: HistoricalRecord[]) => void,
  options: { verifiedOnly?: boolean } = {}
) {
  const db = getFirebaseDb();
  const verifiedOnly = options.verifiedOnly ?? true;

  if (!db) {
    callback(localHistoricalRecords.filter((record) => !verifiedOnly || record.isVerified));
    return () => undefined;
  }

  const recordsQuery: Query = verifiedOnly
    ? query(collection(db, "historicalRecords"), where("isVerified", "==", true), orderBy("createdAt", "desc"))
    : query(collection(db, "historicalRecords"), orderBy("createdAt", "desc"));

  return onSnapshot(
    recordsQuery,
    (snapshot) => {
      callback(snapshot.docs.map((item) => normalizeRecord(item.data(), item.id)));
    },
    () => {
      callback([]);
    }
  );
}

export async function getHistoricalRecordById(id: string) {
  const db = getFirebaseDb();
  if (!db) {
    return localHistoricalRecords.find((record) => record.id === id && record.isVerified) ?? null;
  }

  const snapshot = await getDoc(doc(db, "historicalRecords", id));
  if (!snapshot.exists()) {
    return null;
  }

  const record = normalizeRecord(snapshot.data(), snapshot.id);
  return record.isVerified ? record : null;
}

export async function upsertHistoricalRecord(record: HistoricalRecordDraft) {
  const db = getFirebaseDb();
  if (!db) {
    throw new Error("Firebase nao configurado.");
  }

  const id = record.id || createRecordId(record);
  await setDoc(doc(db, "historicalRecords", id), {
    ...record,
    id,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp()
  });
}

export async function importHistoricalRecords(records: HistoricalRecordDraft[]) {
  const existingRecords = await getHistoricalRecords({ verifiedOnly: false });
  const validRecords = records.filter((record) => validateHistoricalRecord(record, existingRecords).valid);

  for (const record of validRecords) {
    await upsertHistoricalRecord({
      ...record,
      importMethod: "csv"
    });
  }

  return { imported: validRecords.length };
}

function normalizeSafeImportJob(data: Record<string, unknown>, id: string): SafeImportJob {
  return {
    id,
    sourceType: (data.sourceType || "text") as SafeImportJob["sourceType"],
    sourceUrl: String(data.sourceUrl || ""),
    uploadedFileName: String(data.uploadedFileName || ""),
    status: (data.status || "analyzed") as SafeImportJob["status"],
    createdAt: normalizeDate(data.createdAt),
    createdBy: String(data.createdBy || ""),
    totalItems: Number(data.totalItems || 0),
    safeItems: Number(data.safeItems || 0),
    reviewItems: Number(data.reviewItems || 0),
    blockedItems: Number(data.blockedItems || 0)
  };
}

function normalizeSafeImportItem(data: Record<string, unknown>, id: string): SafeImportItem {
  return {
    id,
    jobId: String(data.jobId || ""),
    type: (data.type || "vitima") as SafeImportItem["type"],
    title: String(data.title || ""),
    extractedData: data.extractedData as SafeImportItem["extractedData"],
    rewrittenSummary: String(data.rewrittenSummary || ""),
    sourceName: String(data.sourceName || ""),
    sourceUrl: String(data.sourceUrl || ""),
    riskLevel: (data.riskLevel || "REVISAR") as SafeImportItem["riskLevel"],
    riskReasons: Array.isArray(data.riskReasons) ? data.riskReasons.map(String) : [],
    status: (data.status || "pending") as SafeImportItem["status"],
    approvedBy: String(data.approvedBy || ""),
    approvedAt: normalizeDate(data.approvedAt),
    createdAt: normalizeDate(data.createdAt)
  };
}

export async function createSafeImportJob(input: {
  sourceType: SafeImportSourceType;
  sourceUrl: string;
  uploadedFileName: string;
  createdBy: string;
  items: SafeImportItem[];
}) {
  const db = getFirebaseDb();
  if (!db) {
    return { id: `local-${Date.now()}` };
  }

  const summary = {
    totalItems: input.items.length,
    safeItems: input.items.filter((item) => item.riskLevel === "SEGURO").length,
    reviewItems: input.items.filter((item) => item.riskLevel === "REVISAR").length,
    blockedItems: input.items.filter((item) => item.riskLevel === "BLOQUEADO").length
  };

  const jobRef = await addDoc(collection(db, "safe_import_jobs"), {
    sourceType: input.sourceType,
    sourceUrl: input.sourceUrl,
    uploadedFileName: input.uploadedFileName,
    status: "analyzed",
    createdAt: serverTimestamp(),
    createdBy: input.createdBy,
    ...summary
  });

  await Promise.all(
    input.items.map((item) =>
      addDoc(collection(db, "safe_import_items"), {
        ...item,
        id: undefined,
        jobId: jobRef.id,
        createdAt: serverTimestamp()
      })
    )
  );

  await addSafeImportAuditLog({
    jobId: jobRef.id,
    itemId: "",
    action: "job_created",
    adminId: input.createdBy,
    message: `Job analisado com ${summary.totalItems} item(ns).`
  });

  return { id: jobRef.id };
}

export async function getSafeImportJobs(): Promise<SafeImportJob[]> {
  const db = getFirebaseDb();
  if (!db) return [];

  const snapshot = await getDocs(query(collection(db, "safe_import_jobs"), orderBy("createdAt", "desc"), limit(20)));
  return snapshot.docs.map((item) => normalizeSafeImportJob(item.data(), item.id));
}

export async function getSafeImportItems(jobId: string): Promise<SafeImportItem[]> {
  const db = getFirebaseDb();
  if (!db) return [];

  const snapshot = await getDocs(query(collection(db, "safe_import_items"), where("jobId", "==", jobId), orderBy("createdAt", "asc")));
  return snapshot.docs.map((item) => normalizeSafeImportItem(item.data(), item.id));
}

export async function updateSafeImportItemStatus(
  item: SafeImportItem,
  status: SafeImportItem["status"],
  adminId: string,
  message: string
) {
  const db = getFirebaseDb();
  if (!db) return;

  await updateDoc(doc(db, "safe_import_items", item.id), {
    status,
    approvedBy: status === "approved" || status === "imported" ? adminId : item.approvedBy,
    approvedAt: status === "approved" || status === "imported" ? serverTimestamp() : item.approvedAt
  });

  await addSafeImportAuditLog({
    jobId: item.jobId,
    itemId: item.id,
    action: status,
    adminId,
    message
  });
}

export async function addSafeImportAuditLog(input: {
  jobId: string;
  itemId: string;
  action: string;
  adminId: string;
  message: string;
}) {
  const db = getFirebaseDb();
  if (!db) return;

  await addDoc(collection(db, "import_audit_logs"), {
    ...input,
    createdAt: serverTimestamp()
  });
}

export async function importSafeItemToHistoricalRecords(item: SafeImportItem, adminId: string) {
  if (item.riskLevel === "BLOQUEADO") {
    throw new Error("Itens bloqueados nao podem ser importados.");
  }

  if (item.riskLevel === "REVISAR" && item.status !== "approved") {
    throw new Error("Itens em revisao exigem aprovacao humana antes da importacao.");
  }

  if (!item.sourceName || !item.sourceUrl) {
    throw new Error("Todo item importado precisa ter fonte.");
  }

  const group =
    item.type === "sobrevivente"
      ? "Judeus"
      : item.type === "vitima"
        ? "Judeus"
        : "Outros grupos perseguidos";

  await upsertHistoricalRecord({
    fullName: item.extractedData.name || item.title,
    birthDate: item.extractedData.birthYear,
    birthPlace: item.extractedData.placeOfBirth,
    deathDate: item.extractedData.deathYear,
    deathPlace: item.extractedData.placeOfDeath,
    persecutedGroup: group,
    shortBio: item.rewrittenSummary,
    sourceName: item.sourceName,
    sourceUrl: item.sourceUrl,
    photoUrl: "",
    recordType: item.type === "sobrevivente" ? "survivor" : "victim",
    isVerified: true,
    importMethod: "external_link",
    birthYear: item.extractedData.birthYear,
    deathYear: item.extractedData.deathYear,
    nationality: item.extractedData.nationality,
    category: item.type,
    importedByAI: true,
    reviewedByHuman: item.riskLevel === "REVISAR" || item.status === "approved"
  });

  await updateSafeImportItemStatus(item, "imported", adminId, "Item importado para historicalRecords.");
}

export async function getStories(): Promise<MemorialStory[]> {
  const db = getFirebaseDb();
  if (!db) {
    return memorialStories;
  }

  const [victimsSnapshot, survivorsSnapshot] = await Promise.all([
    getDocs(query(collection(db, "victims"), where("isVerified", "==", true), orderBy("createdAt", "desc"))),
    getDocs(query(collection(db, "survivors"), where("isVerified", "==", true), orderBy("createdAt", "desc")))
  ]);

  const victims = victimsSnapshot.docs.map((item) => {
    const data = item.data();
    return {
      id: item.id,
      type: "Vitima" as const,
      fullName: data.fullName,
      birthDate: data.birthDate,
      birthPlace: data.birthPlace,
      deathDate: data.deathDate,
      deathPlace: data.deathPlace,
      location: data.deathPlace || data.birthPlace,
      persecutedGroup: data.persecutedGroup,
      shortBio: data.shortBio,
      biography: data.biography || data.shortBio,
      photoUrl: data.photoUrl,
      sourceUrl: data.sourceUrl,
      sourceTitle: data.sourceTitle || "Fonte historica",
      isVerified: data.isVerified,
      createdAt: normalizeDate(data.createdAt),
      updatedAt: normalizeDate(data.updatedAt)
    } satisfies MemorialStory;
  });

  const survivors = survivorsSnapshot.docs.map((item) => {
    const data = item.data();
    return {
      id: item.id,
      type: "Sobrevivente" as const,
      fullName: data.fullName,
      birthDate: data.birthDate,
      birthPlace: data.birthPlace,
      location: data.birthPlace,
      persecutedGroup: data.persecutedGroup || "Judeus",
      shortBio: data.shortBio || data.testimony?.slice(0, 180) || "Testemunho preservado.",
      biography: data.biography || data.testimony || "Testemunho preservado.",
      photoUrl: data.photoUrl,
      sourceUrl: data.sourceUrl,
      sourceTitle: data.sourceTitle || "Fonte historica",
      isVerified: data.isVerified,
      createdAt: normalizeDate(data.createdAt),
      updatedAt: normalizeDate(data.updatedAt)
    } satisfies MemorialStory;
  });

  return [...victims, ...survivors];
}

export async function getStoryById(id: string) {
  const db = getFirebaseDb();
  if (!db) {
    return memorialStories.find((story) => story.id === id) ?? null;
  }

  for (const collectionName of ["victims", "survivors"] as const) {
    const snapshot = await getDoc(doc(db, collectionName, id));
    if (snapshot.exists()) {
      const data = snapshot.data();
      return {
        id: snapshot.id,
        type: collectionName === "victims" ? "Vitima" : "Sobrevivente",
        fullName: data.fullName,
        birthDate: data.birthDate,
        birthPlace: data.birthPlace,
        deathDate: data.deathDate,
        deathPlace: data.deathPlace,
        location: data.deathPlace || data.birthPlace,
        persecutedGroup: data.persecutedGroup || "Judeus",
        shortBio: data.shortBio || data.testimony?.slice(0, 180) || "Historia preservada.",
        biography: data.biography || data.testimony || data.shortBio,
        photoUrl: data.photoUrl,
        sourceUrl: data.sourceUrl,
        sourceTitle: data.sourceTitle || "Fonte historica",
        isVerified: data.isVerified,
        createdAt: normalizeDate(data.createdAt),
        updatedAt: normalizeDate(data.updatedAt)
      } satisfies MemorialStory;
    }
  }

  return null;
}

export async function getTimelineEvents(): Promise<TimelineEvent[]> {
  const db = getFirebaseDb();
  if (!db) {
    return timelineEvents;
  }

  const snapshot = await getDocs(query(collection(db, "timelineEvents"), orderBy("year", "asc")));
  return snapshot.docs.map((item) => ({ id: item.id, ...item.data() }) as TimelineEvent);
}

export async function getApprovedMessages(): Promise<VisitorMessage[]> {
  const db = getFirebaseDb();
  if (!db) {
    return [
      {
        id: "sample-approved",
        name: "Memória Viva",
        message: "Lembrar e uma forma de proteger o futuro.",
        approved: true,
        createdAt: new Date().toISOString()
      }
    ];
  }

  const snapshot = await getDocs(
    query(collection(db, "visitorMessages"), where("approved", "==", true), orderBy("createdAt", "desc"), limit(20))
  );

  return snapshot.docs.map((item) => {
    const data = item.data();
    return {
      id: item.id,
      name: data.name,
      message: data.message,
      approved: data.approved,
      createdAt: normalizeDate(data.createdAt)
    };
  });
}

export async function submitVisitorMessage(input: Pick<VisitorMessage, "name" | "message">) {
  const db = getFirebaseDb();
  if (!db) {
    return { ok: true, localOnly: true };
  }

  await addDoc(collection(db, "visitorMessages"), {
    name: input.name.trim(),
    message: input.message.trim(),
    approved: false,
    createdAt: serverTimestamp()
  });

  return { ok: true, localOnly: false };
}

export async function upsertStory(story: MemorialStory) {
  const db = getFirebaseDb();
  if (!db) {
    throw new Error("Firebase nao configurado.");
  }

  const collectionName = story.type === "Vitima" ? "victims" : "survivors";
  await setDoc(doc(db, collectionName, story.id), {
    ...story,
    createdAt: story.createdAt || serverTimestamp(),
    updatedAt: serverTimestamp()
  });
}

export async function removeStory(story: MemorialStory) {
  const db = getFirebaseDb();
  if (!db) {
    throw new Error("Firebase nao configurado.");
  }

  await deleteDoc(doc(db, story.type === "Vitima" ? "victims" : "survivors", story.id));
}

export async function approveMessage(id: string) {
  const db = getFirebaseDb();
  if (!db) {
    throw new Error("Firebase nao configurado.");
  }

  await updateDoc(doc(db, "visitorMessages", id), { approved: true });
}
