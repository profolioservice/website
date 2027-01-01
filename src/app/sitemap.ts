import type { MetadataRoute } from "next";
import { publicRoutes } from "@/data/site";
import { siteOrigin } from "@/lib/site-origin";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteOrigin) return [];
  return publicRoutes.map(({ path }) => ({ url: new URL(path, siteOrigin).toString() }));
}
