import { type MetadataRoute } from "next";

import { PROJECTS, SERVICES } from "~/content";

const BASE_URL = "https://alvarezwebworks.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes: Array<{
    path: string;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
    priority: number;
  }> = [
    { path: "", changeFrequency: "monthly", priority: 1.0 },
    { path: "/services", changeFrequency: "monthly", priority: 0.9 },
    ...SERVICES.map((s) => ({
      path: `/services/${s.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    { path: "/pricing", changeFrequency: "monthly", priority: 0.9 },
    { path: "/work", changeFrequency: "weekly", priority: 0.8 },
    ...PROJECTS.map((p) => ({
      path: `/work/${p.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    { path: "/about", changeFrequency: "monthly", priority: 0.8 },
    { path: "/contact", changeFrequency: "monthly", priority: 0.8 },
  ];

  return routes.map((route) => ({
    url: `${BASE_URL}${route.path}`,
    lastModified: new Date(),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
