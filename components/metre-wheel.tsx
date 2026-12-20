"use client"

import { useState } from "react"
import { PatternStrip } from "@/components/metre-strip"

export interface MetreItem {
  key: string
  name: string
  afail: string
  pattern: string
  signature: string
  description: string
  works: string
}

export const CLASSICAL_METRES: MetreItem[] = [
  {
    key: "mutaqarib-mahzuf",
    name: "متقارب مثمن محذوف",
    afail: "فعولن فعولن فعولن فعل",
    pattern: "U-- U-- U-- U-",
    signature: "شاهنامهٔ فردوسی · بوستان سعدی",
    description: "وزن حماسی و تعلیمی؛ پرکاربردترین بحر در منظومه‌های حماسی و شاهنامه فردوسی.",
    works: "شاهنامه، بوستان، اسکندرنامه",
  },
  {
    key: "mutaqarib-salem",
    name: "متقارب مثمن سالم",
    afail: "فعولن فعولن فعولن فعولن",
    pattern: "U-- U-- U-- U--",
    signature: "سرآغاز منظومه‌های حماسی",
    description: "صورت کامل بحر متقارب بدون حذف هجای پایانی؛ ضرب‌آهنگ متقارن و یکدست.",
    works: "بخش‌هایی از شاهنامه و حماسه‌های کهن",
  },
  {
    key: "hazaj-salem",
    name: "هزج مثمن سالم",
    afail: "مفاعیلن مفاعیلن مفاعیلن مفاعیلن",
    pattern: "U--- U--- U--- U---",
    signature: "غزل ۳ حافظ · خسرو و شیرین نظامی",
    description: "وزن روایی و غنایی؛ بستر اصلی غزل‌های بلند و منظومه‌های عاشقانه نظامی گنجوی.",
    works: "دیوان حافظ، خسرو و شیرین، لیلی و مجنون",
  },
  {
    key: "hazaj-akhrab",
    name: "هزج مثمن اخرب مقبوض محذوف",
    afail: "مفعولن مفاعلن فعولن",
    pattern: "--U- U-U- U--",
    signature: "رباعیات خیام · دوبیتی‌های باباطاهر",
    description: "بحر اختصاصی رباعی و دوبیتی‌های فهلوی با هجاهای ضربی و پایان کوتاه.",
    works: "رباعیات خیام، دوبیتی‌های باباطاهر، رباعیات عطار",
  },
  {
    key: "ramal-mahzuf",
    name: "رمل مثمن محذوف",
    afail: "فاعلاتن فاعلاتن فاعلاتن فاعلن",
    pattern: "-U-- -U-- -U-- -U-",
    signature: "غزل ۲۹۶ حافظ · غزلیات سعدی",
    description: "پرمصرف‌ترین بحر غزل کلاسیک فارسی پس از هزج؛ وزنی روان، رقصان و عاشقانه.",
    works: "دیوان حافظ، دیوان شمس، غزلیات سعدی",
  },
  {
    key: "ramal-makhbon",
    name: "رمل مثمن مخبون محذوف",
    afail: "فعولاتن فعولاتن فعولاتن فعلن",
    pattern: "UU-- UU-- UU-- UU-",
    signature: "مثنوی معنوی مولانا · منطق‌الطیر عطار",
    description: "وزن مثنوی عرفانی با خبن در پای نخست؛ مناسب بازگویی حکایات و اندیشه‌های معنوی.",
    works: "مثنوی معنوی، منطق‌الطیر، ویس و رامین",
  },
  {
    key: "ramal-salem",
    name: "رمل مثمن سالم",
    afail: "فاعلاتن فاعلاتن فاعلاتن فاعلاتن",
    pattern: "-U-- -U-- -U-- -U--",
    signature: "قصاید تعلیمی و اشعار حکمی",
    description: "صورت چهارپایه سالم بحر رمل؛ طنین گسترده و فاخر در قصاید و اشعار تعلیمی.",
    works: "قصاید سنایی، ناصرخسرو و خاقانی",
  },
  {
    key: "mojtass-makhbon",
    name: "مجتث مثمن مخبون محذوف",
    afail: "مفعولن فاعلاتن مفعولن فاعلن",
    pattern: "--U- -U-- --U- -U-",
    signature: "غزل ۲ حافظ (صلاح کار کجا)",
    description: "بحر غزل‌های پرشور با آغاز ضربی و ترکیب متناوب ارکان؛ موسیقی درونی غنی.",
    works: "دیوان حافظ، دیوان خواجو، غزلیات صائب",
  },
  {
    key: "mozare-makhbon",
    name: "مضارع مثمن اخرب مکفوف",
    afail: "مفعولن فاعلاتن مفعولن فاعلاتن",
    pattern: "--U- -U-- --U- -U--",
    signature: "قطعات عرفانی و اشعار عاشقانه",
    description: "از زیباترین اوزان غزل فارسی با دو پایه متناوب و پایان کشیده و آرام‌بخش.",
    works: "غزلیات شمس، دیوان حافظ، قصاید سنایی",
  },
  {
    key: "khafif-makhbon",
    name: "خفیف مثمن مخبون محذوف",
    afail: "فاعلاتن مفاعیلن فاعلن",
    pattern: "-U-- U--- -U-",
    signature: "حدیقةالحقیقه سنایی · هفت‌پیکر نظامی",
    description: "وزن مراثی و منظومه‌های فکری؛ ریتمی محزون، کشیده و عمیق.",
    works: "حدیقةالحقیقه، هفت‌پیکر، مراثی سعدی",
  },
  {
    key: "rajaz-salem",
    name: "رجز مثمن سالم",
    afail: "مستفعلن مستفعلن مستفعلن مستفعلن",
    pattern: "--U- --U- --U- --U-",
    signature: "ای ساربان آهسته ران (سعدی)",
    description: "بحر رجز متقارن؛ ضرب‌آهنگ محکم، طبل‌مانند و حماسی در غزل و قصیده.",
    works: "غزلیات سعدی، منظومه‌های علمی کهن",
  },
  {
    key: "sari-matvi",
    name: "سریع مثمن مطوی",
    afail: "مستفعلن مفتعلن مستفعلن مفتعلن",
    pattern: "--U- --U- --U- --U-",
    signature: "مخزن‌الاسرار نظامی گنجوی",
    description: "طی در پای دوم؛ ریتم تند، کوبنده و پرانرژی در منظومه‌های اخلاقی و عرفانی.",
    works: "مخزن‌الاسرار، تحفةالاحرار جامی",
  },
]

const CENTER = 200
const R_OUT = 190
const R_IN = 118
const SECTOR_GAP = 0.018

const point = (r: number, a: number) =>
  `${(CENTER + Math.cos(a) * r).toFixed(1)} ${(CENTER + Math.sin(a) * r).toFixed(1)}`

const arcBand = (rIn: number, rOut: number, a0: number, a1: number) =>
  `M ${point(rOut, a0)} A ${rOut} ${rOut} 0 0 1 ${point(rOut, a1)} L ${point(rIn, a1)} A ${rIn} ${rIn} 0 0 0 ${point(rIn, a0)} Z`

// هر قطاع یک بحر است و کمان‌های درون آن با کمّیت هجاها متناسب‌اند.
const SECTORS = CLASSICAL_METRES.map((m, i) => {
  const step = (Math.PI * 2) / CLASSICAL_METRES.length
  const a0 = i * step - Math.PI / 2 + SECTOR_GAP
  const a1 = (i + 1) * step - Math.PI / 2 - SECTOR_GAP
  const units = [...m.pattern.replace(/\s/g, "")].map((c) => (c === "U" ? 1 : 2))
  const total = units.reduce((a, b) => a + b, 0)
  let cursor = 0
  const arcs = units.map((unit) => {
    const start = a0 + (cursor / total) * (a1 - a0)
    cursor += unit
    const end = a0 + (cursor / total) * (a1 - a0)
    return { d: arcBand(R_IN + 8, R_OUT, start + 0.003, end - 0.003), isShort: unit === 1 }
  })
  return { key: m.key, hit: arcBand(R_IN, R_OUT, a0, a1), marker: arcBand(R_IN - 2, R_IN + 3, a0, a1), arcs }
})

export function MetreWheel() {
  const [selectedIdx, setSelectedIdx] = useState(0)
  const activeMetre = CLASSICAL_METRES[selectedIdx] || CLASSICAL_METRES[0]!

  return (
    <section id="metres" className="px-4 py-16 md:py-24">
      <div className="container mx-auto max-w-6xl" dir="rtl">
        <div className="mb-10 max-w-2xl">
          <h2 className="mb-3 font-kufi text-2xl font-bold leading-relaxed text-foreground md:text-3xl md:leading-relaxed">
            بحور کلاسیک عروض فارسی، روی صفحهٔ تعاملی
          </h2>
          <p className="text-base text-muted-foreground">
            جدول تعاملی ۱۲ بحر اصلی شعر فارسی با افاعیل، الگوی هجایی و شواهد دیوانی. هر بخش از چرخ یا فهرست را برگزینید تا مشخصات و شاهکارهای سروده‌شده در آن وزن را مشاهده کنید.
          </p>
        </div>

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:sticky lg:top-24 lg:col-span-5">
            <div className="relative mx-auto aspect-square w-full max-w-[420px]">
              <svg viewBox="0 0 400 400" className="h-full w-full select-none" aria-hidden="true">
                {SECTORS.map((sector, i) => {
                  const isSelected = i === selectedIdx
                  return (
                    <g key={sector.key} onClick={() => setSelectedIdx(i)} className="group cursor-pointer">
                      <path d={sector.hit} fill="transparent" />
                      <g
                        className={`transition-opacity duration-200 ${
                          isSelected ? "opacity-100" : "opacity-35 group-hover:opacity-70"
                        }`}
                      >
                        {sector.arcs.map((arc, j) => (
                          <path key={j} d={arc.d} className={arc.isShort ? "fill-syl-short" : "fill-syl-long"} />
                        ))}
                      </g>
                      {isSelected && <path d={sector.marker} className="fill-primary" />}
                    </g>
                  )
                })}
              </svg>
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <p className="w-[46%] text-balance text-center text-lg font-bold leading-relaxed text-foreground sm:text-xl">
                  {activeMetre.name}
                </p>
              </div>
            </div>

            <dl className="mt-8 space-y-4" aria-live="polite">
              <div>
                <dt className="text-xs text-muted-foreground">افاعیل عروضی</dt>
                <dd className="font-naskh text-lg font-bold text-foreground">{activeMetre.afail}</dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground">آثار و منظومه‌های شاخص</dt>
                <dd className="text-base text-foreground">{activeMetre.works}</dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground">کاربرد ادبی و لحن</dt>
                <dd className="text-base text-foreground">{activeMetre.description}</dd>
              </div>
            </dl>
          </div>

          <ul className="divide-y divide-border border-y border-border lg:col-span-7">
            {CLASSICAL_METRES.map((m, idx) => {
              const isSelected = idx === selectedIdx
              return (
                <li key={m.key}>
                  <button
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedIdx(idx)}
                    className={`grid w-full gap-x-6 gap-y-2 px-3 py-3 text-right transition-colors sm:grid-cols-2 sm:items-center ${
                      isSelected ? "bg-secondary" : "hover:bg-secondary/60"
                    }`}
                  >
                    <span className="min-w-0">
                      <span className={`block text-base font-semibold ${isSelected ? "text-primary" : "text-foreground"}`}>
                        {m.name}
                      </span>
                      <span className="block text-xs text-muted-foreground">{m.signature}</span>
                    </span>
                    <PatternStrip pattern={m.pattern} />
                  </button>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
