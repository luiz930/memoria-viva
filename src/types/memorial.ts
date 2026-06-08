export type PersecutedGroup =
  | "Judeus"
  | "Roma e Sinti"
  | "Pessoas com deficiencia"
  | "Homossexuais"
  | "Prisioneiros politicos"
  | "Testemunhas de Jeova"
  | "Prisioneiros de guerra sovieticos"
  | "Outros grupos perseguidos";

export type StoryType = "Vitima" | "Sobrevivente";

export type HistoricalRecordType = "victim" | "survivor";

export type ImportMethod = "manual" | "csv" | "external_link";

export type SafeImportSourceType = "url" | "csv" | "json" | "text";

export type SafeImportStatus = "draft" | "analyzed" | "partially_imported" | "completed" | "rejected";

export type SafeImportRiskLevel = "SEGURO" | "REVISAR" | "BLOQUEADO";

export type SafeImportItemStatus = "pending" | "approved" | "edited" | "rejected" | "imported" | "blocked";

export type SafeImportCategory =
  | "vitima"
  | "sobrevivente"
  | "local historico"
  | "evento historico"
  | "documento publico";

export type HistoricalRecord = {
  id: string;
  fullName: string;
  birthDate: string;
  birthPlace: string;
  deathDate: string;
  deathPlace: string;
  persecutedGroup: PersecutedGroup;
  shortBio: string;
  sourceName: string;
  sourceUrl: string;
  photoUrl: string;
  recordType: HistoricalRecordType;
  isVerified: boolean;
  importMethod: ImportMethod;
  createdAt: string;
  updatedAt: string;
};

export type HistoricalRecordDraft = Omit<HistoricalRecord, "id" | "createdAt" | "updatedAt"> & {
  id?: string;
  birthYear?: string;
  deathYear?: string;
  nationality?: string;
  category?: string;
  importedByAI?: boolean;
  reviewedByHuman?: boolean;
};

export type RecordValidation = {
  valid: boolean;
  errors: string[];
  duplicate: boolean;
};

export type MemorialStory = {
  id: string;
  type: StoryType;
  fullName: string;
  birthDate: string;
  birthPlace: string;
  deathDate?: string;
  deathPlace?: string;
  location: string;
  persecutedGroup: PersecutedGroup;
  shortBio: string;
  biography: string;
  photoUrl: string;
  sourceUrl: string;
  sourceTitle: string;
  isVerified: boolean;
  createdAt: string;
  updatedAt: string;
};

export type TimelineEvent = {
  id: string;
  year: number;
  date: string;
  title: string;
  description: string;
  details: string;
  context: string;
  category:
    | "ascensao_nazista"
    | "persecucao"
    | "guerra"
    | "guetos"
    | "campos"
    | "resistencia"
    | "exterminio"
    | "libertacao"
    | "julgamento"
    | "fim_da_guerra";
  sourceName: string;
  sourceUrl: string;
  relatedSources?: Array<{ name: string; url: string }>;
  status: "Registro verificado";
  sensitive?: boolean;
  featured?: boolean;
};

export type VictimGroup = {
  name: PersecutedGroup;
  estimate: string;
  description: string;
  context: string;
  sourceTitle: string;
  sourceUrl: string;
};

export type SourceItem = {
  title: string;
  organization: string;
  url: string;
  type: "Museu" | "Enciclopedia" | "Memorial" | "Biblioteca" | "Organizacao";
};

export type VisitorMessage = {
  id?: string;
  name: string;
  message: string;
  approved: boolean;
  createdAt: string;
};

export type SafeImportJob = {
  id: string;
  sourceType: SafeImportSourceType;
  sourceUrl: string;
  uploadedFileName: string;
  status: SafeImportStatus;
  createdAt: string;
  createdBy: string;
  totalItems: number;
  safeItems: number;
  reviewItems: number;
  blockedItems: number;
};

export type SafeImportExtractedData = {
  name: string;
  birthYear: string;
  deathYear: string;
  placeOfBirth: string;
  placeOfDeath: string;
  concentrationCamp: string;
  nationality: string;
  category: SafeImportCategory;
  sourceName: string;
  sourceUrl: string;
  summary: string;
};

export type SafeImportItem = {
  id: string;
  jobId: string;
  type: SafeImportCategory;
  title: string;
  extractedData: SafeImportExtractedData;
  rewrittenSummary: string;
  sourceName: string;
  sourceUrl: string;
  riskLevel: SafeImportRiskLevel;
  riskReasons: string[];
  status: SafeImportItemStatus;
  approvedBy: string;
  approvedAt: string;
  createdAt: string;
};

export type SafeImportAuditLog = {
  id: string;
  jobId: string;
  itemId: string;
  action: string;
  adminId: string;
  message: string;
  createdAt: string;
};
