"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import { METERS, scanHemistich } from "@persian-quote/arud"
import { cite } from "@persian-quote/tools"
import { SyllableStrip, WeightLegend } from "@/components/metre-strip"
import { PageHeader, sectionTitle } from "@/components/page-header"
import { Button } from "@/components/ui/button"
import { copyText } from "@/lib/copy"
import { fa, faDigits } from "@/lib/persian"
import { cn } from "@/lib/utils"

const FORM_LABELS: Record<string, string> = {
  ghazal: "غزل",
  masnavi: "مثنوی",
  qasida: "قصیده",
  rubai: "رباعی",
  qita: "قطعه",
  tarji: "ترجیع‌بند",
  tarkib: "ترکیب‌بند",
  nimai: "شعر نیمایی",
  nimaee: "شعر نیمایی",
  sepid: "شعر سپید",
  free: "شعر آزاد",
}

const FONTS = [
  { id: "font-naskh", label: "نسخ" },
  { id: "font-nastaliq", label: "نستعلیق" },
  { id: "font-vazirmatn", label: "وزیر" },
]
const SIZES = [
  { id: "text-lg", label: "کوچک" },
  { id: "text-[1.375rem]", label: "متوسط" },
  { id: "text-[1.75rem]", label: "بزرگ" },
]
const CITATIONS = [
  { id: "apa-fa", label: "APA" },
  { id: "chicago-fa", label: "شیکاگو" },
  { id: "bibtex", label: "BibTeX" },
  { id: "csl-json", label: "CSL-JSON" },
] as const

type CitationStyle = (typeof CITATIONS)[number]["id"]
type Neighbour = { id: string; title: string } | null

export interface ReaderPoem {
  id: string
  title: string
  poet_id: string
  poet_name: string
  collection_title?: string
  form?: string
  stanzas: string[][]
  radif?: string
  qafiyeh?: string
  attribution?: { notes?: string }
  rights?: { status?: string; provenance?: string }
  tags?: string[]
  source?: { edition?: string; book?: string }
  structure_meta?: { origin?: string }
}

function Choice({
  label,
  options,
  value,
  onChange,
}: {
  label: string
  options: ReadonlyArray<{ id: string; label: string }>
  value: string
  onChange: (id: string) => void
}) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap items-center">
      {options.map((o) => (
        <button
          key={o.id}
          type="button"
          aria-pressed={value === o.id}
          onClick={() => onChange(o.id)}
          className={cn(
            "h-10 rounded-md px-3 text-sm",
            value === o.id ? "bg-secondary font-semibold text-foreground" : "text-muted-foreground hover:text-foreground",
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  )
}

function CopyButton({ text, children, className }: { text: () => string; children: string; className?: string }) {
  const [copied, setCopied] = useState(false)
  return (
    <Button
      variant="outline"
      className={cn("h-10 px-4", className)}
      onClick={async () => {
        await copyText(text())
        setCopied(true)
        setTimeout(() => setCopied(false), 1800)
      }}
    >
      <span aria-live="polite">{copied ? "کپی شد" : children}</span>
    </Button>
  )
}

function Hemistich({ line, radif }: { line: string; radif?: string }) {
  if (!radif || !line.endsWith(radif)) return <>{line}</>
  return (
    <>
      {line.slice(0, -radif.length)}
      <span className="text-primary">{radif}</span>
    </>
  )
}

function Scansion({ lines, number }: { lines: string[]; number: number }) {
  return (
    <div className="space-y-4 pb-6 pt-2">
      <div className="flex flex-wrap items-center justify-between gap-3 text-muted-foreground">
        <p className="text-sm">تقطیع خودکار بیت {fa(number)}</p>
        <WeightLegend className="text-[13px]" />
      </div>
      {lines.map((line, i) => (
        <SyllableStrip key={i} syllables={scanHemistich(line).syllables} />
      ))}
    </div>
  )
}

export function PoemReaderView({
  poem,
  prevWork,
  nextWork,
}: {
  poem: ReaderPoem
  prevWork?: Neighbour
  nextWork?: Neighbour
}) {
  const [font, setFont] = useState("font-naskh")
  const [size, setSize] = useState("text-[1.375rem]")
  const [openBeyt, setOpenBeyt] = useState<number | null>(null)
  const [style, setStyle] = useState<CitationStyle>("apa-fa")

  const stanzas = poem.stanzas ?? []
  const isCouplets = stanzas.length > 0 && stanzas.every((s) => s.length === 2)
  const radif = poem.radif?.trim()

  // وزن از تقطیع مصراع نخست به دست می‌آید و فقط برای شعر کلاسیک معنا دارد.
  const opening = useMemo(() => {
    const line = isCouplets ? poem.stanzas[0]?.[0] : undefined
    if (!line) return null
    const scan = scanHemistich(line)
    return {
      pattern: scan.syllables.map((s) => (s.weight === "S" ? "U" : "-")).join(""),
      meter: METERS.find((m) => m.name === scan.meter),
    }
  }, [isCouplets, poem.stanzas])

  const citation = useMemo(
    () =>
      cite(
        {
          id: poem.id,
          poetId: poem.poet_id,
          poetName: poem.poet_name,
          title: poem.title,
          collection: poem.collection_title || poem.source?.book || "",
          kind: isCouplets ? "classical" : "modern",
        },
        style,
        openBeyt === null ? undefined : { beyt: openBeyt + 1 },
      ),
    [poem, isCouplets, style, openBeyt],
  )

  const plain = () =>
    `${poem.title}، ${poem.poet_name}\n\n${stanzas.map((s) => s.join("\n")).join("\n\n")}`

  const facts: Array<[string, string | undefined]> = [
    ["قالب", FORM_LABELS[poem.form ?? ""]],
    ["وزن", opening?.meter ? `${opening.meter.name} (${opening.meter.afail})` : undefined],
    ["قافیه", isCouplets ? poem.qafiyeh : undefined],
    ["ردیف", radif],
    ["منبع", poem.source?.edition ? `${poem.collection_title}، تصحیح ${poem.source.edition}` : poem.collection_title],
    [
      "حقوق",
      poem.rights?.status === "public_domain" ? "مالکیت عمومی" : "ممکن است حقوق نشر داشته باشد؛ پیش از انتشار بررسی کنید",
    ],
  ]
  const apiPath = `/v1/works/${encodeURIComponent(poem.id)}`
  const ltrCitation = style === "bibtex" || style === "csl-json"

  return (
    <div className="bg-background">
      <PageHeader
        title={poem.title}
        metre={opening?.pattern ?? ""}
        lead={
          <>
            <Link href={`/poets/${poem.poet_id}`} className="underline underline-offset-4 hover:text-white">
              {poem.poet_name}
            </Link>
            {poem.collection_title && `، ${poem.collection_title}`}
          </>
        }
      />

      <div className="container mx-auto max-w-6xl px-4 py-8 md:py-12">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-border pb-4">
          <div className="flex flex-wrap items-center gap-x-4">
            <Choice label="قلم" options={FONTS} value={font} onChange={setFont} />
            <Choice label="اندازه متن" options={SIZES} value={size} onChange={setSize} />
          </div>
          <CopyButton text={plain}>کپی شعر</CopyButton>
        </div>

        <div className="grid gap-12 pt-6 lg:grid-cols-[minmax(0,1fr)_18rem]">
          <div className="min-w-0">
            {isCouplets && (
              <p className="mb-2 text-sm text-muted-foreground">برای دیدن تقطیع هر بیت، آن را انتخاب کنید.</p>
            )}
            <article className={cn(font, size, font === "font-nastaliq" ? "leading-[2.6]" : "leading-[2.1]")}>
              {isCouplets ? (
                <ol>
                  {stanzas.map((s, i) => (
                    <li key={i} className="border-b border-border last:border-b-0">
                      <button
                        type="button"
                        aria-expanded={openBeyt === i}
                        onClick={() => setOpenBeyt(openBeyt === i ? null : i)}
                        className="grid w-full grid-cols-[2rem_1fr] items-baseline gap-x-2 py-3 text-right hover:bg-secondary/60"
                      >
                        <span className="font-vazirmatn text-sm text-muted-foreground">{fa(i + 1)}</span>
                        <span className="grid gap-x-10 md:grid-cols-2">
                          <span>
                            <Hemistich line={s[0]} radif={radif} />
                          </span>
                          <span>
                            <Hemistich line={s[1]} radif={radif} />
                          </span>
                        </span>
                      </button>
                      {openBeyt === i && (
                        <div className="font-vazirmatn text-base leading-normal">
                          <Scansion lines={s} number={i + 1} />
                        </div>
                      )}
                    </li>
                  ))}
                </ol>
              ) : (
                <div className="max-w-2xl space-y-8">
                  {stanzas.map((s, i) => (
                    <p key={i}>
                      {s.map((line, j) => (
                        <span key={j} className="block">
                          {line}
                        </span>
                      ))}
                    </p>
                  ))}
                </div>
              )}
            </article>
            {poem.structure_meta?.origin === "reconstructed" && (
              <p className="mt-8 max-w-2xl text-sm text-muted-foreground">
                منبع این شعر شکست سطر نداشته و سطرها تقریبی بازسازی شده‌اند.
              </p>
            )}
          </div>

          <aside className="lg:pt-8">
            <dl className="divide-y divide-border border-y border-border">
              {facts
                .filter((f): f is [string, string] => Boolean(f[1]))
                .map(([label, value]) => (
                  <div key={label} className="py-3">
                    <dt className="text-sm text-muted-foreground">{label}</dt>
                    <dd>{faDigits(value)}</dd>
                  </div>
                ))}
            </dl>
            {poem.tags && poem.tags.length > 0 && (
              <ul className="mt-4 flex flex-wrap gap-x-4" aria-label="برچسب‌ها">
                {poem.tags
                  .filter((t) => !FORM_LABELS[t])
                  .map((t) => (
                    <li key={t}>
                      <Link
                        href={`/search?q=${encodeURIComponent(t)}`}
                        className="inline-flex min-h-9 items-center text-primary hover:underline hover:underline-offset-4"
                      >
                        {t}
                      </Link>
                    </li>
                  ))}
              </ul>
            )}
          </aside>
        </div>

        <section aria-labelledby="cite" className="mt-14 border-t border-border pt-8">
          <h2 id="cite" className={sectionTitle}>
            استناد به این شعر
          </h2>
          {isCouplets && (
            <p className="mt-1 text-muted-foreground">
              {openBeyt === null ? "استناد به کل شعر. با انتخاب یک بیت، شماره آن اضافه می‌شود." : `استناد به بیت ${fa(openBeyt + 1)}`}
            </p>
          )}
          <div className="mt-3">
            <Choice label="شیوه استناد" options={CITATIONS} value={style} onChange={(id) => setStyle(id as CitationStyle)} />
          </div>
          <pre
            dir={ltrCitation ? "ltr" : "rtl"}
            className={cn(
              "mt-3 overflow-x-auto whitespace-pre-wrap rounded-md bg-secondary p-4 leading-relaxed",
              ltrCitation ? "text-left font-mono text-sm" : "font-vazirmatn",
            )}
          >
            {citation}
          </pre>
          <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2">
            <CopyButton text={() => citation}>کپی استناد</CopyButton>
            <a href={apiPath} className="text-primary underline underline-offset-4">
              داده JSON
            </a>
            <a href={`${apiPath}?view=lines`} className="text-primary underline underline-offset-4">
              فقط سطرها
            </a>
          </div>
        </section>

        {(prevWork || nextWork) && (
          <nav aria-label="آثار همین مجموعه" className="mt-14 grid grid-cols-2 gap-4 border-t border-border pt-5">
            {prevWork ? (
              <Link href={`/p/${encodeURIComponent(prevWork.id)}`} className="group py-2">
                <span className="block text-sm text-muted-foreground">قبلی</span>
                <span className="font-semibold group-hover:text-primary">{prevWork.title}</span>
              </Link>
            ) : (
              <span />
            )}
            {nextWork && (
              <Link href={`/p/${encodeURIComponent(nextWork.id)}`} className="group py-2 text-left">
                <span className="block text-sm text-muted-foreground">بعدی</span>
                <span className="font-semibold group-hover:text-primary">{nextWork.title}</span>
              </Link>
            )}
          </nav>
        )}
      </div>
    </div>
  )
}
