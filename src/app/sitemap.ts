import type { MetadataRoute } from "next";
import { site } from "@/content/site";

const routes = [
  { path: "/", priority: 1 },
  { path: "/about/", priority: 0.8 },
  { path: "/technology/", priority: 0.9 },
  { path: "/hydrogen/", priority: 0.9 },
  { path: "/benefits-of-hydrogen-vehicles-over-battery/", priority: 0.7 },
  { path: "/news-and-resources/", priority: 0.7 },
  { path: "/faq/", priority: 0.7 },
  { path: "/contact/", priority: 0.6 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((r) => ({
    url: `${site.url}${r.path}`,
    changeFrequency: "yearly",
    priority: r.priority,
  }));
}
