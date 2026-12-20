"use client"

import { useState, useMemo } from "react"
import { scanHemistich, METERS } from "@persian-quote/arud"
import { SyllableStrip, WeightLegend } from "@/components/metre-strip"

function toPersianDigits(num: number | string): string {
  const p = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"]
  return String(num).replace(/\d/g, (d) => p[Number(d)] || d)
}

const PRESETS = [
  {
    label: "حافظ · غزل ۲۹۶",
    m1: "در وفای عشق تو مشهور خوبانم چو شمع",
    m2: "شب‌نشین کوی سربازان و رندانم چو شمع",
  },
  {
    label: "فردوسی · شاهنامه",
    m1: "به نام خداوند جان و خرد",
    m2: "کزین برتر اندیشه برنگذرد",
  },
  {
    label: "فردوسی · وصیت",
    m1: "چو ایران نباشد تن من مباد",
    m2: "بدین بوم و بر زنده یک تن مباد",
  },
]

function extractRhyme(m1: string, m2?: string) {
  if (!m2 || !m2.trim()) {
    const t1 = m1.trim().split(/\s+/).filter(Boolean)
    const q1 = t1[t1.length - 1] || "ندارد"
    return { redif: "فاقد ردیف", ravi: q1.slice(-2) || q1, q1, q2: "ندارد" }
  }
  const t1 = m1.trim().split(/\s+/).filter(Boolean)
  const t2 = m2.trim().split(/\s+/).filter(Boolean)
  let n = 0
  while (
    n < Math.min(t1.length, t2.length) &&
    t1[t1.length - 1 - n] === t2[t2.length - 1 - n]
  ) {
    n++
  }
  const redif = n > 0 ? t1.slice(t1.length - n).join(" ") : ""
  const q1 = t1[t1.length - 1 - n] || ""
  const q2 = t2[t2.length - 1 - n] || ""

  let ravi = ""
  for (let i = 1; i <= Math.min(q1.length, q2.length); i++) {
    if (q1.slice(-i) === q2.slice(-i)) {
      ravi = q1.slice(-i)
    } else {
      break
    }
  }
  if (!ravi) ravi = q2.slice(-2) || q2

  return {
    redif: redif ? `«${redif}»` : "فاقد ردیف (غیرمردف)",
    ravi: `«${ravi}»`,
    q1: `«${q1}»`,
    q2: `«${q2}»`,
  }
}

export function HeroAruzInstrument() {
  const [activePreset, setActivePreset] = useState<number | "custom">(0)
  const [customInput, setCustomInput] = useState(PRESETS[0]!.m1)

  const preset = activePreset === "custom" ? null : PRESETS[activePreset]!
  const activeM1 = preset ? preset.m1 : customInput
  const activeM2 = preset ? preset.m2 : ""

  const scan1 = useMemo(() => (activeM1.trim() ? scanHemistich(activeM1) : null), [activeM1])
  const scan2 = useMemo(() => (activeM2.trim() ? scanHemistich(activeM2) : null), [activeM2])
  const meter = useMemo(() => METERS.find((m) => m.name === scan1?.meter) ?? null, [scan1])
  const rhyme = useMemo(() => extractRhyme(activeM1, activeM2), [activeM1, activeM2])

  const isAligned =
    scan1 && scan2 ? scan1.meter === scan2.meter && scan1.syllables.length === scan2.syllables.length : null

  const facts = scan1
    ? [
        { label: "وزن", value: scan1.meter || "شناخته نشد" },
        ...(meter ? [{ label: "رکن پایه", value: meter.foot }] : []),
        { label: "شمار هجا", value: toPersianDigits(scan1.syllables.length) },
        ...(scan2
          ? [
              { label: "ردیف", value: rhyme.redif },
              { label: "حروف قافیه", value: rhyme.ravi },
              { label: "تراز دو مصراع", value: isAligned ? "کامل" : "ناهمتراز" },
            ]
          : []),
        ...(scan1.meter
          ? [{ label: "ضریب اطمینان", value: `${toPersianDigits(Math.round(scan1.confidence * 100))}٪` }]
          : []),
      ]
    : []

  const lines = [
    { text: activeM1, scan: scan1, name: "مصراع اول" },
    { text: activeM2, scan: scan2, name: "مصراع دوم" },
  ].filter((line) => line.scan)

  return (
    <div dir="rtl">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-1" role="group" aria-label="نمونه‌های شعر">
          {PRESETS.map((p, idx) => (
            <button
              key={p.label}
              type="button"
              aria-pressed={activePreset === idx}
              onClick={() => {
                setActivePreset(idx)
                setCustomInput(p.m1)
              }}
              className={`min-h-10 rounded-md px-3 text-sm transition-colors ${
                activePreset === idx
                  ? "bg-white/15 font-semibold text-white"
                  : "text-field-muted hover:bg-white/10 hover:text-white"
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>

        <label className="flex min-h-11 items-center gap-3 rounded-md border border-white/40 px-3 text-sm transition-colors focus-within:border-syl-long md:w-96">
          <span className="shrink-0 text-field-muted">مصراع شما</span>
          <input
            type="text"
            value={customInput}
            onChange={(e) => {
              setCustomInput(e.target.value)
              setActivePreset("custom")
            }}
            placeholder="مثلاً: به نام خداوند جان و خرد"
            className="w-full min-w-0 bg-transparent text-base text-white caret-syl-long outline-none placeholder:text-field-muted"
          />
        </label>
      </div>

      <div className="mt-4 space-y-4">
        {lines.map((line) => (
          <div key={line.name}>
            <p className="sr-only">{line.name}</p>
            <p className="font-nastaliq mb-2 text-center sm:mb-4 text-[1.45rem] leading-[2.3] text-white sm:text-4xl sm:leading-[2.2] lg:text-[2.75rem] lg:leading-[2.1]">
              {line.text}
            </p>
            <SyllableStrip syllables={line.scan!.syllables} />
          </div>
        ))}
        {lines.length === 0 && (
          <p className="py-16 text-center text-field-muted">
            یک مصراع بنویسید تا هجاها و وزن آن نمایش داده شود.
          </p>
        )}
      </div>

      <div className="mt-6 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <dl className="flex flex-wrap gap-x-8 gap-y-3" aria-live="polite">
          {facts.map((fact) => (
            <div key={fact.label}>
              <dt className="text-xs text-field-muted">{fact.label}</dt>
              <dd className="text-base font-semibold text-white">{fact.value}</dd>
            </div>
          ))}
        </dl>
        <WeightLegend className="shrink-0 text-field-muted" />
      </div>
    </div>
  )
}
