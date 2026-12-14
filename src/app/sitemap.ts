import type { MetadataRoute } from "next";
import { SPECIALIZATIONS } from "@/data/doctor-data";
import { ARTICLES } from "@/data/articles-data";
import { LOCATION_PAGES, TREATMENTS } from "@/data/treatments-data";
import { canonicalUrl } from "@/lib/seo-config";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: {
    path: string;
    changeFrequency: "weekly" | "monthly";
    priority: number;
  }[] = [
    { path: "/", changeFrequency: "weekly", priority: 1.0 },
    { path: "/about", changeFrequency: "monthly", priority: 0.9 },
    { path: "/specializations", changeFrequency: "weekly", priority: 0.9 },
    { path: "/articles", changeFrequency: "weekly", priority: 0.9 },
    { path: "/patient-info", changeFrequency: "monthly", priority: 0.85 },
    { path: "/contact", changeFrequency: "monthly", priority: 0.9 },
  ];

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: canonicalUrl(route.path),
    lastModified: new Date("2026-12-09"),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const specialtyEntries: MetadataRoute.Sitemap = SPECIALIZATIONS.map(
    (spec) => ({
      url: canonicalUrl(`/specializations/${spec.slug}`),
      lastModified: new Date("2026-12-09"),
      changeFrequency: "monthly",
      priority: 0.88,
    })
  );

  const articleEntries: MetadataRoute.Sitemap = ARTICLES.map((article) => ({
    url: canonicalUrl(`/articles/${article.slug}`),
    lastModified: new Date(article.publishedDate),
    changeFrequency: "monthly",
    priority: 0.84,
  }));

  const pageDate = new Date("2026-12-14");
  const treatmentEntries: MetadataRoute.Sitemap = TREATMENTS.map((t) => ({
    url: canonicalUrl(`/treatments/${t.slug}`),
    lastModified: pageDate,
    changeFrequency: "monthly",
    priority: 0.86,
  }));
  const locationEntries: MetadataRoute.Sitemap = LOCATION_PAGES.map((l) => ({
    url: canonicalUrl(`/locations/${l.slug}`),
    lastModified: pageDate,
    changeFrequency: "monthly",
    priority: 0.85,
  }));
  const hindiEntry: MetadataRoute.Sitemap = [
    {
      url: canonicalUrl("/hi"),
      lastModified: pageDate,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];

  return [
    ...staticEntries,
    ...specialtyEntries,
    ...treatmentEntries,
    ...locationEntries,
    ...hindiEntry,
    ...articleEntries,
  ];
}
