// منبع حقیقتی جستجوی فرمان‌پالت.
// تمام اقلام قابل جستجو (اندپوینت‌ها، مفاهیم موتور، راهنما، دستورها، و قطعه‌کدها) در اینجا نگهداری می‌شوند.
// CommandBar در ریشه برنامه mount می‌شود و این فایل را می‌خواند.

import { API_ENDPOINTS, PROMPTS, V1_ENDPOINTS, type Endpoint } from "@/lib/docs-content"

export type DocItemCategory =
  | "endpoint"
  | "engine"
  | "guide"
  | "snippet"
  | "prompt"

export interface DocItem {
  id: string
  title: string
  titleEn?: string
  desc: string
  category: DocItemCategory
  href: string
  external?: boolean
  keywords: string[]
  payload?: string
}

export const DOC_CATEGORIES: Record<DocItemCategory, { label: string; icon: string }> = {
  endpoint: { label: "اندپوینت‌ها", icon: "route" },
  engine: { label: "موتور تیغ", icon: "cpu" },
  guide: { label: "راهنما", icon: "book" },
  snippet: { label: "قطعه‌کدها", icon: "code" },
  prompt: { label: "پرامپت‌های آماده", icon: "sparkles" },
}

const endpointItems = (list: Endpoint[]): DocItem[] =>
  list.map((e) => ({
    id: `ep-${e.id}`,
    title: e.title,
    titleEn: e.titleEn,
    desc: e.paths[0],
    category: "endpoint",
    href: `/docs#${e.id}`,
    keywords: [...e.keywords, ...e.paths],
  }))

const guide = (id: string, title: string, desc: string, href: string, keywords: string[]): DocItem => ({
  id,
  title,
  desc,
  category: "guide",
  href,
  keywords,
})

export const DOC_INDEX: DocItem[] = [
  ...endpointItems(API_ENDPOINTS),
  ...endpointItems(V1_ENDPOINTS),

  guide("page-search", "جستجوی شعر", "جستجو در متن همه آثار", "/search", ["search", "جستجو", "poem"]),
  guide("page-poets", "شاعران", "فهرست شاعران و آثارشان", "/poets", ["poets", "شاعر", "حافظ", "نیما"]),
  guide("page-wheel", "گردونه بحور", "پیدا کردن وزن یک مصراع", "/#metres", ["metre", "وزن", "عروض", "بحر"]),
  guide("page-tools", "ابزارهای پژوهش", "تقطیع، نمایه واژه و مقایسه متن", "/#academic-tools", ["tools", "پژوهش", "تقطیع"]),
  guide("page-embed", "ساخت ویجت", "تنظیم و پیش‌نمایش ویجت", "/embed", ["embed", "widget", "iframe", "ویجت"]),
  guide("page-examples", "نمونه کد", "درخواست آماده در چند زبان", "/examples", ["javascript", "python", "php", "go", "curl", "نمونه"]),
  guide("quickstart", "شروع سریع", "نخستین درخواست", "/docs#quickstart", ["start", "شروع", "آموزش"]),
  guide("auth", "دسترسی و سقف درخواست", "بدون کلید، ۱۲۰ درخواست در دقیقه", "/docs#auth", ["auth", "key", "cors", "limit", "کلید"]),
  guide("errors", "خطاها", "کدهای پاسخ و معنای آن‌ها", "/docs#errors", ["error", "خطا", "404", "429", "503"]),
  guide("self-host", "راه‌اندازی نسخه خودتان", "نصب و اجرای مخزن", "/docs#self-host", ["deploy", "self-host", "نصب", "استقرار"]),
  guide("troubleshoot", "عیب‌یابی", "مشکل‌های رایج", "/docs#troubleshoot", ["fix", "debug", "مشکل"]),

  {
    id: "engine",
    title: "موتور تیغ",
    titleEn: "Tigh engine",
    desc: "بخش‌های موتور و آزمایش زنده یک درخواست",
    category: "engine",
    href: "/sakhtar",
    keywords: ["tigh", "engine", "router", "cache", "کش", "rate limit", "circuit breaker", "مدار شکن"],
  },

  {
    id: "snip-curl-fal",
    title: "فال حافظ با cURL",
    desc: "یک غزل تصادفی",
    category: "snippet",
    href: "/docs#v1-fal",
    keywords: ["hafez", "فال", "curl"],
    payload: 'curl "https://pq.adicon.ir/v1/fal"',
  },
  {
    id: "snip-js",
    title: "شعر تصادفی با JavaScript",
    desc: "درخواست با fetch",
    category: "snippet",
    href: "/docs#quickstart",
    keywords: ["javascript", "fetch", "js"],
    payload: `const res = await fetch("https://pq.adicon.ir/api/quotes?random=true&limit=1")
const { data } = await res.json()
console.log(data[0].text_persian)`,
  },
  {
    id: "snip-py",
    title: "شعر تصادفی با Python",
    desc: "درخواست با requests",
    category: "snippet",
    href: "/docs#quickstart",
    keywords: ["python", "requests"],
    payload: `import requests

res = requests.get("https://pq.adicon.ir/api/quotes", params={"random": "true", "limit": 1}, timeout=10)
print(res.json()["data"][0]["text_persian"])`,
  },

  ...PROMPTS.map(
    (p): DocItem => ({
      id: `prompt-${p.id}`,
      title: p.title,
      desc: p.desc,
      category: "prompt",
      href: "/docs#ai-prompts",
      keywords: ["prompt", "پرامپت"],
      payload: p.text,
    }),
  ),
]

// تابع امتیازدهی سریع بر پایه match ساده.
// مناسب برای فهرست کوچک مستندات.
export function scoreItem(item: DocItem, q: string): number {
  if (!q) return 1
  const needle = q.toLowerCase().trim()
  if (!needle) return 1

  const haystackTitle = item.title.toLowerCase()
  const haystackTitleEn = (item.titleEn || "").toLowerCase()
  const haystackDesc = item.desc.toLowerCase()
  const haystackKeywords = item.keywords.join(" ").toLowerCase()

  let score = 0

  if (haystackTitle.startsWith(needle)) score += 30
  if (haystackTitle.includes(needle)) score += 20

  if (haystackTitleEn.startsWith(needle)) score += 25
  if (haystackTitleEn.includes(needle)) score += 15

  if (haystackDesc.includes(needle)) score += 8

  for (const kw of item.keywords) {
    const k = kw.toLowerCase()
    if (k === needle) score += 12
    if (k.startsWith(needle)) score += 8
    if (k.includes(needle)) score += 4
  }

  // توکن‌های جداگانه: اگر query چندکلمه‌ای بود، تمام توکن‌ها باید match شوند
  const tokens = needle.split(/\s+/).filter(Boolean)
  if (tokens.length > 1) {
    let allMatched = true
    for (const t of tokens) {
      const matched =
        haystackTitle.includes(t) ||
        haystackTitleEn.includes(t) ||
        haystackDesc.includes(t) ||
        haystackKeywords.includes(t)
      if (!matched) {
        allMatched = false
        break
      }
    }
    if (allMatched) score += 10
  }

  // payload اولویت بیشتری دارد (برای snippet)
  if (item.payload && item.payload.toLowerCase().includes(needle)) score += 5

  return score
}

export function searchDocs(query: string, limit = 60): DocItem[] {
  if (!query.trim()) {
    return DOC_INDEX.slice(0, Math.min(limit, 12))
  }

  const results = DOC_INDEX.map((item) => ({ item, score: scoreItem(item, query) }))
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((r) => r.item)

  return results
}
