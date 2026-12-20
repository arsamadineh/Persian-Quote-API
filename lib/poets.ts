import { loadCanonicalStore } from "@persian-quote/core/storage"
import type { Poem } from "@persian-quote/schema"

// شناسهٔ general یک شاعر نیست؛ سخنان کوتاه گویندگان مختلف زیر آن گرد آمده است.
export const APHORISMS_SLUG = "general"

export const ERA_NAMES: Record<string, string> = {
  pre_islamic: "پیش از اسلام",
  early_islamic: "سده‌های نخستین اسلامی",
  seljuk: "دوره سلجوقی",
  khwarazmian: "دوره خوارزمشاهی",
  ilkhanate: "دوره ایلخانی",
  timurid: "دوره تیموری",
  safavid: "دوره صفوی",
  afsharid_zand: "دوره افشاریه و زندیه",
  qajar: "دوره قاجار",
  constitutional: "دوره مشروطه",
  pahlavi: "دوره پهلوی",
  contemporary: "معاصر",
}

const MODERN = new Set(["constitutional", "pahlavi", "contemporary"])

export type PoetSummary = {
  slug: string
  name: string
  english: string
  era: string
  works: number
  modern: boolean
  birth: number
}

export function listPoets(): { poets: PoetSummary[]; aphorisms: number; works: number } {
  const store = loadCanonicalStore()
  const counts = new Map<string, number>()
  for (const w of store.works.values()) counts.set(w.poet_id, (counts.get(w.poet_id) ?? 0) + 1)

  const poets = [...new Set(store.poets.values())]
    .filter((p) => p.slug !== APHORISMS_SLUG)
    .map((p: any) => ({
      slug: p.slug,
      name: p.name_persian,
      english: p.name_english,
      era: ERA_NAMES[p.era] ?? "",
      works: counts.get(p.slug) ?? 0,
      modern: MODERN.has(p.era),
      birth: p.birth?.year_gregorian ?? 9999,
    }))
  return { poets, aphorisms: counts.get(APHORISMS_SLUG) ?? 0, works: store.works.size }
}

export function getPoet(slug: string) {
  return loadCanonicalStore().poets.get(slug)
}

export function worksOf(slug: string): Poem[] {
  return [...loadCanonicalStore().works.values()]
    .filter((w) => w.poet_id === slug)
    .sort((a, b) =>
      (a.collection_title ?? "").localeCompare(b.collection_title ?? "", "fa") ||
      a.collection_id.localeCompare(b.collection_id) ||
      a.number - b.number)
}
