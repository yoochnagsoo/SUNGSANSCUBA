import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/discover-scuba", "/padi", "/reservation", "/about", "/gallery"]
    .map((path) => ({ url: siteUrl + path }));
}
