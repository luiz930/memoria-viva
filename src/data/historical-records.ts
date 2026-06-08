import { memorialStories } from "./stories";
import type { HistoricalRecord } from "@/types/memorial";

export const localHistoricalRecords: HistoricalRecord[] = memorialStories.map((story) => ({
  id: story.id,
  fullName: story.fullName,
  birthDate: story.birthDate,
  birthPlace: story.birthPlace,
  deathDate: story.deathDate || "",
  deathPlace: story.deathPlace || "",
  persecutedGroup: story.persecutedGroup,
  shortBio: story.shortBio,
  sourceName: story.sourceTitle,
  sourceUrl: story.sourceUrl,
  photoUrl: story.photoUrl,
  recordType: story.type === "Vitima" ? "victim" : "survivor",
  isVerified: story.isVerified,
  importMethod: "manual",
  createdAt: story.createdAt,
  updatedAt: story.updatedAt
}));
