import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/metadata";

const routes = [
  "",
  "/about",
  "/services",
  "/fleet",
  "/how-it-works",
  "/contact",
  "/faq",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return routes.map((route) => ({
    url: route === "" ? `${siteUrl}/` : `${siteUrl}${route}`,
    lastModified,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "/contact" ? 0.9 : 0.8,
  }));
}
