"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import { Input } from "@/components/ui/input"
import { fa } from "@/lib/persian"
import type { PoetSummary } from "@/lib/poets"
import { cn } from "@/lib/utils"

const normalize = (s: string) =>
  s.toLowerCase().replace(/ي/g, "ی").replace(/ك/g, "ک").replace(/[\s\u200c.]/g, "")

export function PoetIndex({ poets, aphorisms }: { poets: PoetSummary[]; aphorisms: number }) {
  const [query, setQuery] = useState("")
  const [byWorks, setByWorks] = useState(false)

  const groups = useMemo(() => {
    const q = normalize(query)
    const found = poets.filter((p) => normalize(p.name + p.english).includes(q))
    const sorted = (modern: boolean, natural: (a: PoetSummary, b: PoetSummary) => number) =>
      found.filter((p) => p.modern === modern).sort(byWorks ? (a, b) => b.works - a.works : natural)
    return [
      { title: "کلاسیک", items: sorted(false, (a, b) => a.birth - b.birth) },
      { title: "معاصر", items: sorted(true, (a, b) => a.name.localeCompare(b.name, "fa")) },
    ].filter((g) => g.items.length)
  }, [poets, query, byWorks])

  return (
    <div className="container mx-auto max-w-6xl px-4 py-10 md:py-14">
      <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="نام شاعر"
          aria-label="جستجوی نام شاعر"
          className="h-11 sm:max-w-sm"
        />
        <div
          role="group"
          aria-label="ترتیب فهرست"
          className="flex gap-1 self-start rounded-lg border border-border bg-card p-1 text-sm"
        >
          {(
            [
              ["ترتیب نام", false],
              ["تعداد آثار", true],
            ] as const
          ).map(([label, value]) => (
            <button
              key={label}
              type="button"
              aria-pressed={byWorks === value}
              onClick={() => setByWorks(value)}
              className={cn(
                "min-h-10 rounded-md px-4 font-medium",
                byWorks === value ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground",
              )}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {groups.map((g) => (
        <section key={g.title} className="mb-12 lg:grid lg:grid-cols-[10rem_minmax(0,1fr)] lg:gap-10">
          <h2 className="mb-3 font-kufi text-xl font-bold leading-relaxed md:text-2xl lg:sticky lg:top-24 lg:self-start">
            {g.title}
          </h2>
          <ul className="grid gap-x-12 border-t border-border sm:grid-cols-2">
            {g.items.map((p) => (
              <li key={p.slug} className="border-b border-border">
                <Link href={`/poets/${p.slug}`} className="group flex min-h-16 items-center justify-between gap-4 py-3">
                  <span>
                    <span className="block text-lg font-semibold group-hover:text-primary">{p.name}</span>
                    {!p.modern && <span className="text-sm text-muted-foreground">{p.era}</span>}
                  </span>
                  <span className="shrink-0 text-sm text-muted-foreground">{fa(p.works)} اثر</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}

      {groups.length === 0 && <p className="py-12 text-muted-foreground">شاعری با نام «{query}» در مجموعه نیست.</p>}

      {!query && (
        <p className="lg:mr-[12.5rem]">
          <Link href="/poets/general" className="font-medium text-primary underline-offset-4 hover:underline">
            {fa(aphorisms)} سخن کوتاه از بزرگان
          </Link>
        </p>
      )}
    </div>
  )
}
