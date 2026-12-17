import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { siteUrl } from "@/lib/portfolio";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", ...projects.map((project) => "/projects/" + project.slug)].map((path) => ({
    url: siteUrl + path,
  }));
}
