import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";

export const dynamic = "force-static";

// Set NEXT_PUBLIC_SITE_URL to your domain when you deploy (e.g. https://mowfak.com).
const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/projects", "/services", "/about", "/contact"].map((p) => ({ url: `${base}${p}` }));
  return [...pages, ...projects.map((p) => ({ url: `${base}/projects/${p.slug}` }))];
}
