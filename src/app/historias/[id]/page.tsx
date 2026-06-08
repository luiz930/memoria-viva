import type { Metadata } from "next";
import { StoryDetailClient } from "./story-detail-client";

export const metadata: Metadata = {
  title: "Registro historico"
};

export default async function StoryDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <StoryDetailClient id={id} />;
}
