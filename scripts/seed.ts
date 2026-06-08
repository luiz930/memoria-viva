import { initializeApp, cert, getApps } from "firebase-admin/app";
import { getFirestore, Timestamp } from "firebase-admin/firestore";
import { localHistoricalRecords } from "../src/data/historical-records";
import { memorialStories } from "../src/data/stories";
import { timelineEvents } from "../src/data/timeline";
import { sources } from "../src/data/sources";

const projectId = process.env.FIREBASE_PROJECT_ID || process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
const privateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n");

if (!projectId || !clientEmail || !privateKey) {
  throw new Error(
    "Defina FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL e FIREBASE_PRIVATE_KEY antes de executar npm run seed."
  );
}

if (!getApps().length) {
  initializeApp({
    credential: cert({
      projectId,
      clientEmail,
      privateKey
    })
  });
}

const db = getFirestore();

async function seedCollection<T extends object>(collectionName: string, items: T[]) {
  const batch = db.batch();

  for (const item of items) {
    const maybeItemWithId = item as T & { id?: string };
    const id = maybeItemWithId.id || crypto.randomUUID();
    const ref = db.collection(collectionName).doc(id);
    batch.set(ref, {
      ...item,
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now()
    });
  }

  await batch.commit();
  console.log(`Seed aplicado em ${collectionName}: ${items.length} registros.`);
}

async function main() {
  await seedCollection(
    "victims",
    memorialStories
      .filter((story) => story.type === "Vitima")
      .map((story) => ({
        ...story,
        deathDate: story.deathDate || null,
        deathPlace: story.deathPlace || null
      }))
  );

  await seedCollection(
    "survivors",
    memorialStories
      .filter((story) => story.type === "Sobrevivente")
      .map((story) => ({
        ...story,
        testimony: story.biography
      }))
  );

  await seedCollection("timelineEvents", timelineEvents);
  await seedCollection("sources", sources);
  await seedCollection("historicalRecords", localHistoricalRecords);

  await db.collection("visitorMessages").add({
    name: "Memoria Viva",
    message: "Lembrar e uma forma de proteger o futuro.",
    approved: true,
    createdAt: Timestamp.now()
  });

  console.log("Seed inicial concluido.");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
