import { site } from "@/content/site";
import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/course", "/login", "/checkout", "/welcome", "/api"],
    },
    sitemap: `${site.brand.domain}/sitemap.xml`,
  };
}
