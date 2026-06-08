import type { MetadataRoute } from "next";

const routes = [
  "",
  "/holocausto",
  "/vitimas",
  "/historias",
  "/linha-do-tempo",
  "/auschwitz",
  "/fontes-historicas",
  "/nunca-mais",
  "/mensagens"
];

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://memoriaviva.local";
  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: route === "" ? 1 : 0.8
  }));
}
