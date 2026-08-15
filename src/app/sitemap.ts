import { site } from "@/content/site";
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.brand.domain;
  return [
    { url: base, lastModified: new Date() },
    { url: `${base}/who-am-i`, lastModified: new Date() },
    { url: `${base}/terms`, lastModified: new Date() },
    { url: `${base}/privacy`, lastModified: new Date() },
    { url: `${base}/earnings-disclaimer`, lastModified: new Date() },
  ];
}
