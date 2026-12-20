"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import { CodeBlock } from "@/components/code-block"
import { PageHeader, sectionTitle } from "@/components/page-header"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { faDigits } from "@/lib/persian"
import { cn } from "@/lib/utils"

const SITE = "https://pq.adicon.ir"

type Field = { name: string; label: string; value: string }
type Example = { id: string; title: string; desc: string; path: string; fixed?: Record<string, string>; fields: Field[] }

const EXAMPLES: Example[] = [
  { id: "random", title: "شعر تصادفی", desc: "چند شعر تصادفی از همه شاعران.", path: "/api/quotes", fixed: { random: "true" }, fields: [{ name: "limit", label: "تعداد", value: "2" }] },
  { id: "hafez", title: "غزل حافظ", desc: "یک غزل با شماره آن، از ۱ تا ۴۹۷. متن به صورت بیت به بیت می‌آید.", path: "/api/quotes/hafez", fields: [{ name: "id", label: "شماره غزل", value: "296" }] },
  { id: "search", title: "جستجو", desc: "جستجو در متن و عنوان همه آثار، به ترتیب ارتباط.", path: "/v1/search", fields: [{ name: "q", label: "عبارت", value: "باران" }, { name: "limit", label: "تعداد", value: "2" }] },
  { id: "poet", title: "آثار یک شاعر", desc: "آثار شاعر با وزن، قافیه و وضعیت حقوقی هر اثر.", path: "/v1/works", fields: [{ name: "poet", label: "شناسه شاعر", value: "saadi" }, { name: "limit", label: "تعداد", value: "1" }] },
  { id: "shereno", title: "شعر نو", desc: "شعر معاصر بر اساس نام شاعر یا عنوان.", path: "/api/quotes/shereno", fields: [{ name: "poet", label: "نام شاعر", value: "نیما یوشیج" }, { name: "limit", label: "تعداد", value: "1" }] },
  { id: "daily", title: "شعر روز", desc: "یک شعر که در طول روز به وقت تهران ثابت می‌ماند.", path: "/v1/daily", fields: [] },
  { id: "sayings", title: "سخن بزرگان", desc: "سخن کوتاه بر اساس نام گوینده.", path: "/api/quotes/non-poetry", fields: [{ name: "author", label: "گوینده", value: "انیشتین" }, { name: "limit", label: "تعداد", value: "2" }] },
]

const CODE = {
  React: {
    language: "tsx",
    filename: "persian-quote.tsx",
    code: `import { useEffect, useState } from "react"

export function PersianQuote() {
  const [quote, setQuote] = useState(null)

  useEffect(() => {
    fetch("${SITE}/api/quotes?random=true&limit=1")
      .then((res) => res.json())
      .then((json) => setQuote(json.data[0]))
  }, [])

  if (!quote) return null

  return (
    <figure dir="rtl">
      <blockquote style={{ whiteSpace: "pre-line" }}>{quote.text_persian}</blockquote>
      <figcaption>{quote.poet}</figcaption>
    </figure>
  )
}`,
  },
  Vue: {
    language: "vue",
    filename: "PersianQuote.vue",
    code: `<script setup>
import { onMounted, ref } from "vue"

const quote = ref(null)

onMounted(async () => {
  const res = await fetch("${SITE}/api/quotes?random=true&limit=1")
  quote.value = (await res.json()).data[0]
})
</script>

<template>
  <figure v-if="quote" dir="rtl">
    <blockquote style="white-space: pre-line">{{ quote.text_persian }}</blockquote>
    <figcaption>{{ quote.poet }}</figcaption>
  </figure>
</template>`,
  },
  JavaScript: {
    language: "html",
    filename: "index.html",
    code: `<figure dir="rtl">
  <blockquote id="verse" style="white-space: pre-line"></blockquote>
  <figcaption id="poet"></figcaption>
</figure>

<script type="module">
  const res = await fetch("${SITE}/api/quotes?random=true&limit=1")
  const [quote] = (await res.json()).data
  document.getElementById("verse").textContent = quote.text_persian
  document.getElementById("poet").textContent = quote.poet
</script>`,
  },
  Python: {
    language: "python",
    filename: "daily_poem.py",
    code: `import requests

res = requests.get("${SITE}/v1/daily", timeout=10)
res.raise_for_status()
poem = res.json()["poem"]

print(poem["title"], "-", poem["poet_name"])
for stanza in poem["stanzas"]:
    print("\\n".join(stanza))`,
  },
} as const

const initialValues = (e: Example) => Object.fromEntries(e.fields.map((f) => [f.name, f.value]))

export default function ExamplesPage() {
  const [active, setActive] = useState(EXAMPLES[0])
  const [values, setValues] = useState<Record<string, string>>(initialValues(EXAMPLES[0]))
  const [result, setResult] = useState<{ status: number; body: string; ms: number } | null>(null)
  const [busy, setBusy] = useState(false)
  const [failed, setFailed] = useState(false)
  const [lang, setLang] = useState<keyof typeof CODE>("React")

  const path = useMemo(() => {
    const p = new URLSearchParams(active.fixed)
    for (const f of active.fields) if (values[f.name]?.trim()) p.set(f.name, values[f.name].trim())
    const s = p.toString()
    return active.path + (s ? `?${s}` : "")
  }, [active, values])

  const choose = (e: Example) => {
    setActive(e)
    setValues(initialValues(e))
    setResult(null)
    setFailed(false)
  }

  const send = async () => {
    setBusy(true)
    setFailed(false)
    const started = performance.now()
    try {
      const res = await fetch(path)
      const json = await res.json()
      setResult({ status: res.status, body: JSON.stringify(json, null, 2), ms: Math.round(performance.now() - started) })
    } catch {
      setFailed(true)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="bg-background">
      <PageHeader
        title="نمونه کد و آزمایش زنده"
        metre="-U-- -U-- -U-- -U--"
        lead="یک درخواست واقعی بفرستید، پاسخ را ببینید و کد آماده را در برنامه خود به کار ببرید. کلید API لازم نیست."
      />

      <div className="container mx-auto max-w-6xl space-y-16 px-4 py-10 md:space-y-24 md:py-14">
        <section aria-labelledby="try">
          <h2 id="try" className={sectionTitle}>
            آزمایش API
          </h2>
          <div className="mt-5 grid gap-6 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-10">
            <div role="group" aria-label="نمونه درخواست" className="-mx-4 flex gap-1 overflow-x-auto px-4 scrollbar-none lg:mx-0 lg:flex-col lg:px-0">
              {EXAMPLES.map((e) => (
                <button
                  key={e.id}
                  type="button"
                  aria-pressed={active.id === e.id}
                  onClick={() => choose(e)}
                  className={cn(
                    "min-h-11 shrink-0 rounded-md px-4 text-right font-medium transition-colors",
                    active.id === e.id
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:bg-secondary hover:text-foreground",
                  )}
                >
                  {e.title}
                </button>
              ))}
            </div>

            <div className="min-w-0">
              <p className="text-muted-foreground">{active.desc}</p>
              <form
                className="mt-4 flex flex-wrap items-end gap-3"
                onSubmit={(e) => {
                  e.preventDefault()
                  send()
                }}
              >
                {active.fields.map((f) => (
                  <div key={f.name} className="min-w-32 flex-1 space-y-1.5 sm:max-w-56">
                    <Label htmlFor={`f-${f.name}`}>{f.label}</Label>
                    <Input
                      id={`f-${f.name}`}
                      value={values[f.name] ?? ""}
                      onChange={(e) => setValues((v) => ({ ...v, [f.name]: e.target.value }))}
                      className="h-11"
                    />
                  </div>
                ))}
                <Button type="submit" disabled={busy} className="h-11 px-6">
                  {busy ? "در حال دریافت…" : "ارسال درخواست"}
                </Button>
              </form>

              <div className="mt-5">
                <CodeBlock code={`curl "${SITE}${path}"`} language="bash" label="cURL" liveUrl={path} />
              </div>

              {failed && (
                <p role="alert" className="mt-4 text-destructive">
                  پاسخی دریافت نشد. اتصال را بررسی کنید و دوباره بفرستید.
                </p>
              )}
              {result && (
                <div className="mt-4" aria-live="polite">
                  <p className="mb-2 text-sm text-muted-foreground">
                    وضعیت {faDigits(result.status)}، {faDigits(result.ms)} میلی‌ثانیه
                  </p>
                  <CodeBlock code={result.body} language="json" label="پاسخ" maxHeight="26rem" />
                </div>
              )}
            </div>
          </div>
        </section>

        <section aria-labelledby="code" className="grid gap-6 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <h2 id="code" className={sectionTitle}>
              کد آماده
            </h2>
            <p className="mt-2 text-muted-foreground">
              سطرهای شعر با نویسه خط جدید جدا شده‌اند. برای نمایش درست، white-space را روی pre-line بگذارید.
            </p>
            <div role="group" aria-label="زبان" className="mt-5 flex flex-wrap gap-2">
              {(Object.keys(CODE) as Array<keyof typeof CODE>).map((name) => (
                <button
                  key={name}
                  type="button"
                  aria-pressed={lang === name}
                  onClick={() => setLang(name)}
                  className={cn(
                    "min-h-10 rounded-md border px-4 text-sm font-medium",
                    lang === name
                      ? "border-primary bg-primary/10 text-foreground"
                      : "border-border text-muted-foreground hover:text-foreground",
                  )}
                >
                  {name}
                </button>
              ))}
            </div>
          </div>
          <div className="min-w-0 lg:col-span-8">
            <CodeBlock {...CODE[lang]} />
          </div>
        </section>

        <section aria-labelledby="next">
          <h2 id="next" className={sectionTitle}>
            قدم بعد
          </h2>
          <ul className="mt-4 divide-y divide-border border-y border-border">
            {[
              ["/embed", "ویجت بدون کدنویسی", "شعر را با یک iframe در سایت خود نشان دهید."],
              ["/docs", "مرجع کامل API", "همه نشانی‌ها، پارامترها و ساختار پاسخ‌ها."],
              ["/search", "جستجوی شعر", "پیش از نوشتن کد، محتوای مجموعه را ببینید."],
            ].map(([href, title, desc]) => (
              <li key={href}>
                <Link href={href} className="group flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1 py-4">
                  <span className="text-lg font-semibold group-hover:text-primary">{title}</span>
                  <span className="text-muted-foreground">{desc}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  )
}
