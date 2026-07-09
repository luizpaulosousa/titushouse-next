import type { MetadataRoute } from "next"

const BASE_URL = "https://titushouse.vercel.app"

const CATEGORIES = [
  "smartphone",
  "fone-audio",
  "notebook",
  "monitor",
  "tablet",
  "smartwatch",
  "hardware",
  "tv",
  "casa-inteligente",
  "acessorios",
]

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    { url: BASE_URL, lastModified: new Date(), changeFrequency: "daily" as const, priority: 1 },
    { url: `${BASE_URL}/sobre`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.5 },
  ]

  const categoryPages = CATEGORIES.map((cat) => ({
    url: `${BASE_URL}/cat/${cat}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }))

  return [...staticPages, ...categoryPages]
}
