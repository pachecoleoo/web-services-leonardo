import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteUrl) return [];

  // Es una landing de una sola ruta: los anchors no son páginas independientes.
  return [{ url: siteUrl, changeFrequency: "monthly", priority: 1 }];
}
