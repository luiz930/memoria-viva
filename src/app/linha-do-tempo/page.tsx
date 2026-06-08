import type { Metadata } from "next";
import { TimelineFullPage } from "@/components/timeline-full-page";

export const metadata: Metadata = {
  title: "Linha do Tempo"
};

export default function TimelinePage() {
  return <TimelineFullPage />;
}
