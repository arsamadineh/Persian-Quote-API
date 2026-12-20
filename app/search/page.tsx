"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { Search } from "lucide-react"
import { PageHeader } from "@/components/page-header"
import { Button } from "@/components/ui/button"
import { fa, faDigits } from "@/lib/persian"
import { cn } from "@/lib/utils"

const PAGE = 20
const SUGGESTIONS = ["عشق", "چو شمع", "باران", "کوکب هدایت", "ایران", "eshgh"]
const FORMS = [
  ["", "همه"],
  ["ghazal", "غزل"],
  ["nimaee", "نیمایی"],
  ["sepid", "سپید"],
] as const

type Hit = { id: string; doc: any }

// هر نویسه با یک نویسه جایگزین می‌شود تا جای واژه در متن اصلی به هم نریزد.
const norm = (s: string) => s.replace(/ي/g, "ی").replace(/ك/g, "ک").replace(/\u200c/g, " ")
const wordsOf = (query: string) => norm(query).trim().split(/\s+/).filter((w) => w.length > 1)

/** دو سطری را برمی‌گرداند که عبارت در یکی از آن‌ها آمده است. */
function matchedLines(doc: any, query: string): string[] {
  const lines = String(doc.text_plain ?? "")
    .split(/\n| \/ /)
    .filter((l) => l.trim())
  const words = wordsOf(query)
  let best = 0
  let bestScore = 0
  lines.forEach((line, i) => {
    const score = words.filter((w) => norm(line).includes(w)).length
    if (score > bestScore) [best, bestScore] = [i, score]
  })
  const start = doc.form === "ghazal" ? best - (best % 2) : Math.min(best, Math.max(0, lines.length - 2))
  return lines.slice(start, start + 2)
}

function Highlight({ text, query }: { text: string; query: string }) {
  const words = wordsOf(query).map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
  if (!words.length) return <>{text}</>
  const parts: React.ReactNode[] = []
  let last = 0
  for (const m of norm(text).matchAll(new RegExp(words.join("|"), "g"))) {
    const start = m.index ?? 0
    parts.push(text.slice(last, start))
    last = start + m[0].length
    parts.push(
      <mark key={start} className="rounded-sm bg-primary/20 text-inherit">
        {text.slice(start, last)}
      </mark>,
    )
  }
  return (
    <>
      {parts}
      {text.slice(last)}
    </>
  )
}

export default function SearchPage() {
  const [ready, setReady] = useState(false)
  const [query, setQuery] = useState("")
  const [form, setForm] = useState("")
  const [hits, setHits] = useState<Hit[]>([])
  const [total, setTotal] = useState(0)
  const [searched, setSearched] = useState("")
  const [status, setStatus] = useState<"idle" | "loading" | "more" | "done" | "error">("idle")
  const request = useRef(0)

  // عبارت در نشانی صفحه می‌ماند تا پیوند نتیجه قابل ارسال باشد.
  useEffect(() => {
    const p = new URLSearchParams(location.search)
    setQuery(p.get("q") ?? "")
    setForm(p.get("form") ?? "")
    setReady(true)
  }, [])

  const run = async (offset: number) => {
    const q = query.trim()
    const id = ++request.current
    if (!q) {
      setHits([])
      setStatus("idle")
      return
    }
    setStatus(offset ? "more" : "loading")
    const params = new URLSearchParams({ q, limit: String(PAGE), offset: String(offset) })
    if (form) params.set("form", form)
    try {
      const res = await fetch(`/v1/search?${params}`)
      if (!res.ok) throw new Error(String(res.status))
      const json = await res.json()
      if (id !== request.current) return
      setHits((prev) => (offset ? [...prev, ...json.items] : json.items))
      setTotal(json.total)
      setSearched(json.normalizedQuery ?? q)
      setStatus("done")
    } catch {
      if (id === request.current) setStatus("error")
    }
  }

  useEffect(() => {
    if (!ready) return
    const t = setTimeout(() => {
      const p = new URLSearchParams()
      if (query.trim()) p.set("q", query.trim())
      if (form) p.set("form", form)
      const search = p.toString()
      history.replaceState(history.state, "", search ? `?${search}` : location.pathname)
      run(0)
    }, 300)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, query, form])

  return (
    <div className="bg-background">
      <PageHeader title="جستجوی شعر" metre="-U-- U--- -U-">
        <form
          role="search"
          onSubmit={(e) => {
            e.preventDefault()
            run(0)
          }}
          className="relative max-w-3xl"
        >
          <Search className="pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-stone-500" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="واژه یا بخشی از یک مصراع"
            aria-label="عبارت جستجو"
            autoFocus
            className="h-14 w-full rounded-md border-0 bg-white pl-4 pr-12 text-lg text-stone-900 placeholder:text-stone-500 focus:outline-none focus:ring-4 focus:ring-syl-long/60 [&::-webkit-search-cancel-button]:hidden"
          />
        </form>
        <div className="mt-4 flex flex-wrap items-center gap-2 text-sm">
          {SUGGESTIONS.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setQuery(s)}
              className="min-h-10 rounded-md border border-white/30 px-3.5 text-field-muted transition-colors hover:bg-white/10 hover:text-white"
            >
              {s}
            </button>
          ))}
        </div>
      </PageHeader>

      <div className="container mx-auto min-h-[50vh] max-w-6xl px-4 py-8 md:py-10">
        {status === "idle" ? (
          <div className="max-w-2xl text-muted-foreground">
            <p>
              جستجو در متن و عنوان شعر انجام می‌شود. عبارت را با حروف لاتین هم می‌توانید بنویسید؛ مثلا{" "}
              <span dir="ltr">eshgh</span> برای عشق.
            </p>
            <p className="mt-3">
              برای دیدن آثار یک شاعر به{" "}
              <Link href="/poets" className="font-medium text-primary underline-offset-4 hover:underline">
                فهرست شاعران
              </Link>{" "}
              بروید.
            </p>
          </div>
        ) : (
          <>
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
              <p role="status" className="text-muted-foreground">
                {status === "loading" ? "در حال جستجو…" : status === "error" ? "" : `${fa(total)} نتیجه`}
              </p>
              <div role="group" aria-label="قالب شعر" className="flex gap-1 text-sm">
                {FORMS.map(([value, label]) => (
                  <button
                    key={value}
                    type="button"
                    aria-pressed={form === value}
                    onClick={() => setForm(value)}
                    className={cn(
                      "min-h-10 rounded-md px-3.5 font-medium",
                      form === value
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground hover:bg-secondary hover:text-foreground",
                    )}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {status === "error" && (
              <p role="alert" className="py-10">
                جستجو انجام نشد.{" "}
                <button
                  type="button"
                  onClick={() => run(0)}
                  className="font-medium text-primary underline underline-offset-4"
                >
                  دوباره تلاش کنید
                </button>
              </p>
            )}

            {status === "done" && hits.length === 0 && (
              <p className="py-10 text-muted-foreground">
                برای «{query}» شعری پیدا نشد. واژه کوتاه‌تری بنویسید یا قالب را روی «همه» بگذارید.
              </p>
            )}

            <ul className={cn("divide-y divide-border transition-opacity", status === "loading" && "opacity-50")}>
              {hits.map(({ id, doc }) => (
                <li key={id}>
                  <Link
                    href={`/p/${encodeURIComponent(id)}`}
                    className="group block px-2 py-6 transition-colors hover:bg-secondary/60 sm:px-4"
                  >
                    <div className="grid gap-x-10 font-naskh text-xl leading-loose md:grid-cols-2">
                      {matchedLines(doc, searched).map((line, i) => (
                        <p key={i} className="line-clamp-3">
                          <Highlight text={line} query={searched} />
                        </p>
                      ))}
                    </div>
                    <p className="mt-2 flex flex-wrap gap-x-4 text-sm text-muted-foreground">
                      <span className="font-semibold text-foreground group-hover:text-primary">{doc.poet_name}</span>
                      <span>{faDigits(doc.title)}</span>
                      <span>{doc.collection_title}</span>
                    </p>
                  </Link>
                </li>
              ))}
            </ul>

            {hits.length > 0 && hits.length < total && (
              <Button
                variant="outline"
                className="mt-6 h-11 px-6"
                disabled={status === "more"}
                onClick={() => run(hits.length)}
              >
                {status === "more" ? "در حال دریافت…" : "نتیجه‌های بیشتر"}
              </Button>
            )}
          </>
        )}
      </div>
    </div>
  )
}
