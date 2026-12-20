import type { MetadataRoute } from "next"
import { LATEST_VERSION } from "@/lib/changelog"
import { listPoets } from "@/lib/poets"

const SITE_URL = "https://pq.adicon.ir"

// ── صفحات رابط کاربری ─────────────────────────────────
const UI_PAGES: Array<{
  path: string
  priority: number
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"]
}> = [
  { path: "/", priority: 1.0, changeFrequency: "weekly" },
  { path: "/search", priority: 0.9, changeFrequency: "weekly" },
  { path: "/poets", priority: 0.9, changeFrequency: "monthly" },
  { path: "/docs", priority: 0.95, changeFrequency: "weekly" },
  { path: "/sakhtar", priority: 0.85, changeFrequency: "weekly" },
  { path: "/examples", priority: 0.85, changeFrequency: "monthly" },
  { path: "/embed", priority: 0.8, changeFrequency: "monthly" },
  { path: "/contribute", priority: 0.7, changeFrequency: "monthly" },
  { path: "/changelog", priority: 0.6, changeFrequency: "weekly" },
  { path: "/privacy", priority: 0.3, changeFrequency: "yearly" },
  { path: "/terms", priority: 0.3, changeFrequency: "yearly" },
]

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date(LATEST_VERSION.isoDate)

  const ui: MetadataRoute.Sitemap = UI_PAGES.map((p) => ({
    url: `${SITE_URL}${p.path}`,
    lastModified: now,
    changeFrequency: p.changeFrequency,
    priority: p.priority,
  }))

  const poets: MetadataRoute.Sitemap = listPoets().poets.map((p) => ({
    url: `${SITE_URL}/poets/${p.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  }))

  return [...ui, ...poets]
}

