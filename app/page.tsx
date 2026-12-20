"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Check, Copy, Play, Search } from "lucide-react"
import Link from "next/link"
import { AcademicWorkbench } from "@/components/academic-workbench"
import { HeroAruzInstrument } from "@/components/hero-aruz-instrument"
import { MetreWheel } from "@/components/metre-wheel"
import { AcademicSyllabus } from "@/components/academic-syllabus"
import { AcademicFaq } from "@/components/academic-faq"
import { ScrollEnhancements } from "@/components/scroll-enhancements"

function toPersianDigits(num: number | string): string {
  return String(num).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)] || d)
}

interface ApiTabItem {
  title: string
  endpoint: string
  description: string
  params: Array<{ name: string; type: string; required: string; desc: string }>
  response: string
}

function ApiPlayground() {
  const [activeTab, setActiveTab] = useState(0)
  const [copied, setCopied] = useState(false)
  const [origin, setOrigin] = useState("https://pq.adicon.ir")
  const [liveOutput, setLiveOutput] = useState<string | null>(null)
  const [latencyMs, setLatencyMs] = useState<number | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    setOrigin(window.location.origin)
  }, [])

  const apiTabs: ApiTabItem[] = [
    {
      title: "دیوان حافظ (غزل ۲۹۶)",
      endpoint: "/api/quotes/hafez?id=296",
      description: "دسترسی مستقیم به ۴۹۷ غزل مدون دیوان حافظ بر پایه تصحیح قزوینی-غنی با تفکیک دقیق ابیات و مصراع‌ها.",
      params: [
        { name: "id", type: "number", required: "اختیاری", desc: "شماره غزل بر اساس نسخه قزوینی-غنی (۱ تا ۴۹۷)" },
        { name: "random", type: "boolean", required: "اختیاری", desc: "انتخاب تصادفی یک غزل از دیوان" },
        { name: "q", type: "string", required: "اختیاری", desc: "فیلتر بر اساس واژگان متن غزل" },
      ],
      response: `{\n  "success": true,\n  "data": [\n    {\n      "id": 296,\n      "verses": [\n        ["در وفای عشق تو مشهور خوبانم چو شمع", "شب‌نشین کوی سربازان و رندانم چو شمع"],\n        ["روز و شب خوابم نمی‌آید به چشم غم‌پرست", "بس که در بیماری هجر تو گریانم چو شمع"]\n      ],\n      "poet": "حافظ شیرازی",\n      "source": "دیوان حافظ"\n    }\n  ],\n  "count": 1,\n  "total": 497\n}`,
    },
    {
      title: "جستجوی متنی اشعار",
      endpoint: "/api/quotes/search?q=شیراز&limit=2",
      description: "جستجوی چندکلمه‌ای در متن، نام شاعر، عنوان اثر و دیوان‌ها با رتبه‌بندی بسامدی BM25F.",
      params: [
        { name: "q", type: "string", required: "الزامی", desc: "عبارت یا واژگان مورد نظر برای جستجو" },
        { name: "limit", type: "number", required: "اختیاری", desc: "تعداد رکوردهای بازگشتی (پیش‌فرض ۱۰، بیشینه ۱۰۰)" },
        { name: "page", type: "number", required: "اختیاری", desc: "شماره صفحه برای صفحه‌بندی" },
      ],
      response: `{\n  "success": true,\n  "data": [\n    {\n      "id": "h-3",\n      "kind": "hafez",\n      "text_persian": "اگر آن ترک شیرازی به دست آرد دل ما را\\nبه خال هندویش بخشم سمرقند و بخارا را",\n      "poet": "حافظ شیرازی",\n      "poet_english": "Hafez",\n      "source": "دیوان حافظ",\n      "category": "غزل",\n      "tags": ["حافظ", "غزل", "شیراز"]\n    }\n  ],\n  "count": 2,\n  "total": 48,\n  "page": 1,\n  "limit": 2\n}`,
    },
    {
      title: "شعر معاصر و نو",
      endpoint: "/api/quotes/shereno?poet=سهراب سپهری&limit=1",
      description: "بیش از ۴۰۰۰ قطعه شعر معاصر با ساختار مصراع‌های آزاد از نیما یوشیج، اخوان ثالث، شاملو، فروغ و سپهری.",
      params: [
        { name: "poet", type: "string", required: "اختیاری", desc: "نام شاعر نو (پشتیبانی از جستجوی فازی و معادل انگلیسی)" },
        { name: "title", type: "string", required: "اختیاری", desc: "عنوان شعر یا بند مدنظر" },
        { name: "limit", type: "number", required: "اختیاری", desc: "تعداد رکوردهای بازگشتی" },
      ],
      response: `{\n  "success": true,\n  "data": [\n    {\n      "id": "sn-204",\n      "title": "صدای پای آب",\n      "poem": "اهل کاشانم / روزگارم بد نیست / تکه نانی دارم، خرده هوشی، سر سوزن ذوقی",\n      "poet": "سهراب سپهری",\n      "book": "هشت کتاب"\n    }\n  ],\n  "count": 1,\n  "total": 4000\n}`,
    },
    {
      title: "نسخه کامل اثر (v1/works)",
      endpoint: "/v1/works/hafez.ghazaliat.296?view=full",
      description: "بازیابی پرونده کامل نسخه‌شناختی اثر شامل ابیات، وزن عروضی، قافیه، ردیف و گواهی اصالت متن.",
      params: [
        { name: "view", type: "string", required: "اختیاری", desc: "حالت نمایش: full برای دریافت تمامی ابیات و فراداده عروضی" },
      ],
      response: `{\n  "id": "hafez.ghazaliat.296",\n  "title": "غزل ۲۹۶",\n  "poet_name": "حافظ شیرازی",\n  "collection_title": "دیوان حافظ",\n  "radif": "چو شمع",\n  "qafiyeh": "خوبانم، رندانم، گریانم",\n  "stanzas": [\n    ["در وفای عشق تو مشهور خوبانم چو شمع", "شب‌نشین کوی سربازان و رندانم چو شمع"]\n  ]\n}`,
    },
  ]

  const handleCopy = () => {
    const fullUrl = `${window.location.origin}${apiTabs[activeTab].endpoint}`
    navigator.clipboard.writeText(fullUrl)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleRunLive = async () => {
    setIsLoading(true)
    const t0 = performance.now()
    try {
      const res = await fetch(apiTabs[activeTab].endpoint)
      const json = await res.json()
      const elapsed = Math.max(1, Math.round(performance.now() - t0))
      setLatencyMs(elapsed)
      setLiveOutput(JSON.stringify(json, null, 2))
    } catch {
      setLiveOutput(apiTabs[activeTab].response)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="flex flex-col gap-5 text-right" dir="rtl">
      {/* انتخاب‌گر اندپوینت */}
      <div className="flex gap-2 overflow-x-auto pb-1 border-b border-border/70 scrollbar-none">
        {apiTabs.map((tab, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => {
              setActiveTab(idx)
              setCopied(false)
              setLiveOutput(null)
              setLatencyMs(null)
            }}
            className={`px-3.5 py-2 text-xs md:text-sm font-medium transition-colors whitespace-nowrap border-b-2 -mb-px ${
              activeTab === idx
                ? "border-primary text-foreground bg-muted/40 font-semibold"
                : "border-transparent text-muted-foreground hover:text-foreground hover:bg-muted/20"
            }`}
          >
            {tab.title}
          </button>
        ))}
      </div>

      {/* نوار آدرس، اجرای زنده و کپی */}
      <div className="flex flex-wrap items-center gap-2 bg-muted/30 p-2.5 rounded-lg border border-border">
        <Badge variant="outline" className="font-mono text-xs px-2 py-0.5 bg-background font-semibold shrink-0">
          GET
        </Badge>
        <div className="flex-1 overflow-x-auto font-mono text-xs md:text-sm text-left py-0.5 select-all" dir="ltr">
          <span className="text-muted-foreground">{origin}</span>
          <span className="text-foreground font-semibold">{apiTabs[activeTab].endpoint}</span>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <Button
            variant="default"
            size="sm"
            className="h-8 text-xs gap-1.5 px-3"
            onClick={handleRunLive}
            disabled={isLoading}
          >
            <Play className="w-3 h-3" />
            <span>{isLoading ? "در حال دریافت..." : "اجرای زنده"}</span>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 shrink-0 hover:bg-background"
            onClick={handleCopy}
            aria-label="کپی پیوند اندپوینت"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-muted-foreground" />}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        {/* توضیحات و جدول پارامترها */}
        <div className="lg:col-span-5 space-y-3">
          <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
            {apiTabs[activeTab].description}
          </p>

          <div className="border border-border rounded-lg overflow-hidden bg-card">
            <div className="px-3 py-2 border-b border-border bg-muted/20 text-xs font-semibold text-foreground">
              پارامترهای پرس‌وجو (Query Parameters)
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-right text-xs border-collapse">
                <thead>
                  <tr className="border-b border-border/60 text-muted-foreground text-xs">
                    <th className="p-2 text-right font-medium">پارامتر</th>
                    <th className="p-2 text-center font-medium">نوع</th>
                    <th className="p-2 text-right font-medium">توضیح</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/40 font-mono text-xs">
                  {apiTabs[activeTab].params.map((p, idx) => (
                    <tr key={idx} className="hover:bg-muted/10">
                      <td className="p-2 font-semibold text-foreground text-left" dir="ltr">{p.name}</td>
                      <td className="p-2 text-center text-muted-foreground">{p.type}</td>
                      <td className="p-2 font-sans text-muted-foreground">{p.desc}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* نمایش خروجی استاندارد JSON */}
        <div className="lg:col-span-7 border border-border rounded-lg overflow-hidden bg-stone-950 text-stone-100 flex flex-col">
          <div className="px-3 py-1.5 border-b border-stone-800 bg-stone-900/90 flex items-center justify-between text-xs font-mono text-stone-400">
            <span>application/json; charset=utf-8</span>
            <div className="flex items-center gap-2">
              {latencyMs !== null && (
                <span className="text-emerald-400 font-sans">
                  پاسخ زنده ({toPersianDigits(latencyMs)} میلی‌ثانیه)
                </span>
              )}
              <span>200 OK</span>
            </div>
          </div>
          <pre className="p-3.5 font-mono text-xs overflow-auto text-left leading-relaxed max-h-[340px] bg-stone-950 text-stone-200" dir="ltr">
            <code>{liveOutput ?? apiTabs[activeTab].response}</code>
          </pre>
        </div>
      </div>
    </div>
  )
}

const FEATURED_WORKS = [
  {
    id: "hafez.ghazaliat.296",
    title: "غزل ۲۹۶ دیوان حافظ",
    poet: "حافظ شیرازی",
    meter: "بحر رمل مثمن محذوف",
    radif: "چو شمع",
    firstBeyt: [
      "در وفای عشق تو مشهور خوبانم چو شمع",
      "شب‌نشین کوی سربازان و رندانم چو شمع",
    ],
  },
  {
    id: "hafez.ghazaliat.2",
    title: "غزل ۲ دیوان حافظ",
    poet: "حافظ شیرازی",
    meter: "بحر مجتث مثمن مخبون محذوف",
    radif: "کجاست",
    firstBeyt: [
      "صلاح کار کجا و من خراب کجا",
      "ببین تفاوت ره کز کجاست تا به کجا",
    ],
  },
  {
    id: "hafez.ghazaliat.3",
    title: "غزل ۳ دیوان حافظ",
    poet: "حافظ شیرازی",
    meter: "بحر هزج مثمن سالم",
    radif: "را",
    firstBeyt: [
      "اگر آن ترک شیرازی به دست آرد دل ما را",
      "به خال هندویش بخشم سمرقند و بخارا را",
    ],
  },
]

export default function HomePage() {
  const [workspaceMode, setWorkspaceMode] = useState<"academic" | "api">("academic")
  const [showcaseFont, setShowcaseFont] = useState<"naskh" | "nastaliq" | "kufi" | "vazirmatn">("naskh")

  const stats = [
    { label: "اثر در مجموعه", value: "۶٬۹۹۶" },
    { label: "شاعر کلاسیک و معاصر", value: "۴۴" },
    { label: "غزل کامل حافظ", value: "۴۹۷" },
    { label: "سخن کوتاه بزرگان", value: "۹٬۴۶۴" },
  ]

  const technicalSpecs = [
    {
      title: "عروض رایانشی و تقطیع هجایی",
      desc: "هجابندی خودکار اوزان شعر فارسی بر اساس بحور کلاسیک، قاعده وصل همزه و تشخیص هجاهای کشیده، بدون تغییر در رسم‌الخط اصیل دیوان‌ها.",
    },
    {
      title: "استناد علمی استاندارد (APA, BibTeX, CSL)",
      desc: "تولید خودکار کدهای استناد علمی با شناسه‌های یکتا و پایدار برای مقالات پژوهشی، پایان‌نامه‌ها و نرم‌افزارهای مدیریت مراجع.",
    },
    {
      title: "موتور متن‌باز تیغ",
      desc: "مسیریابی، کش پاسخ، سقف درخواست و مدیریت خطا را موتور تیغ در حافظه و بدون پایگاه داده خارجی انجام می‌دهد.",
    },
    {
      title: "آزمون‌ساز دانشگاهی و مقابله نسخ (TEI XML)",
      desc: "طراحی خودکار سؤالات جای خالی ردیف و تشخیص بحر با صدور به Moodle XML و GIFT، همراه با ابزار مقابله نسخ خطی.",
    },
  ]

  const showcaseFontClass = {
    naskh: "font-naskh",
    nastaliq: "font-nastaliq",
    kufi: "font-kufi",
    vazirmatn: "font-vazirmatn",
  }[showcaseFont]

  const sectionTitle =
    "mb-3 font-kufi text-2xl font-bold leading-relaxed text-foreground md:text-3xl md:leading-relaxed"

  return (
    <div className="bg-background text-foreground" dir="rtl">
      <ScrollEnhancements />

      <section className="on-field bg-field px-4 pb-12 pt-10 text-white md:pb-16 md:pt-14">
        <div className="container mx-auto max-w-6xl">
          <div className="mb-10 grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-12">
            <h1 className="font-kufi text-[1.75rem] font-bold leading-[1.7] sm:text-4xl sm:leading-[1.6] lg:col-span-6 lg:text-[2.75rem] lg:leading-[1.55]">
              رابط برنامه‌نویسی و میزکار پژوهشی ادبیات فارسی
            </h1>
            <div className="lg:col-span-6">
              <p className="mb-5 max-w-[60ch] text-base text-field-muted">
                بستر آزاد، رایگان و ساختاریافته برای بازیابی، تقطیع عروضی، مقابله نسخ و پردازش شعر کهن و معاصر فارسی.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <Button asChild className="h-11 bg-syl-long px-5 text-syl-ink hover:bg-white hover:shadow-none">
                  <a href="#workspace-section" onClick={() => setWorkspaceMode("academic")}>
                    کارگاه دانشگاهی و عروض
                  </a>
                </Button>
                <Button
                  asChild
                  variant="ghost"
                  className="h-11 border border-white/50 px-5 text-white hover:bg-white/10 hover:text-white"
                >
                  <Link href="/docs">مستندات API</Link>
                </Button>
                <Button asChild variant="ghost" className="h-11 px-3 text-white hover:bg-white/10 hover:text-white">
                  <Link href="/search">
                    <Search />
                    جستجوی اشعار
                  </Link>
                </Button>
              </div>
            </div>
          </div>

          <HeroAruzInstrument />
        </div>
      </section>

      <section aria-label="آمار پیکره" className="border-b border-border px-4 py-6">
        <dl className="container mx-auto flex max-w-6xl flex-col gap-x-10 gap-y-2 sm:flex-row sm:flex-wrap sm:justify-between">
          {stats.map((s) => (
            <div key={s.label} className="flex items-baseline justify-between gap-2 sm:justify-start">
              <dt className="text-sm text-muted-foreground">{s.label}</dt>
              <dd className="font-semibold">{s.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <MetreWheel />

      <section id="workspace-section" className="bg-secondary/50 px-4 py-16 md:py-24">
        <div id="academic-tools" className="container mx-auto max-w-6xl scroll-mt-20">
          <div className="mb-8 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <h2 className={sectionTitle}>کارگاه دانشگاهی عروض، نسخه‌پژوهی و پردازش متنی</h2>
              <p className="text-base text-muted-foreground">
                تقطیع عروضی، مقابله نسخ خطی، استناد علمی، تحلیل آماری سبک‌سنجی و کنسول زنده توسعه‌دهندگان در مرورگر.
              </p>
            </div>
            <div className="flex shrink-0 gap-1 self-start rounded-lg border border-border bg-card p-1 text-sm lg:self-auto">
              {(
                [
                  ["academic", "دانشگاه و پژوهش"],
                  ["api", "کنسول برنامه‌نویسان"],
                ] as const
              ).map(([mode, label]) => (
                <button
                  key={mode}
                  type="button"
                  aria-pressed={workspaceMode === mode}
                  onClick={() => setWorkspaceMode(mode)}
                  className={`min-h-10 rounded-md px-4 font-medium transition-colors ${
                    workspaceMode === mode
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {workspaceMode === "academic" ? (
            <AcademicWorkbench />
          ) : (
            <div className="rounded-lg border border-border bg-card p-4 sm:p-6">
              <ApiPlayground />
            </div>
          )}
        </div>
      </section>

      <AcademicSyllabus />

      <section className="border-t border-border px-4 py-16 md:py-24">
        <div className="container mx-auto max-w-6xl">
          <div className="mb-8 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <h2 className={sectionTitle}>تالار خوانش دیوانی و تایپوگرافی اصیل فارسی</h2>
              <p className="text-base text-muted-foreground">
                صفحه اختصاصی هر اثر با چیدمان دو ستونه دیوانی، تقطیع عروضی تک‌تک ابیات و چهار قلم اصیل فارسی.
              </p>
            </div>
            <div
              role="group"
              aria-label="پیش‌نمایش قلم"
              className="flex shrink-0 gap-1 self-start rounded-lg border border-border bg-card p-1 text-sm lg:self-auto"
            >
              {(
                [
                  ["naskh", "نسخ ادبی"],
                  ["nastaliq", "نستعلیق"],
                  ["kufi", "کوفی"],
                  ["vazirmatn", "وزیرمتن"],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={showcaseFont === id}
                  onClick={() => setShowcaseFont(id)}
                  className={`min-h-10 whitespace-nowrap rounded-md px-2.5 transition-colors sm:px-3 ${
                    showcaseFont === id
                      ? "bg-primary font-semibold text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="divide-y divide-border border-y border-border">
            {FEATURED_WORKS.map((work) => (
              <Link
                key={work.id}
                href={`/p/${work.id}`}
                className="group block px-2 py-7 transition-colors hover:bg-secondary/60 sm:px-4"
              >
                <div
                  className={`grid gap-x-12 text-xl text-foreground md:grid-cols-2 lg:text-2xl ${showcaseFontClass}`}
                  style={{ lineHeight: showcaseFont === "nastaliq" ? 2.6 : 2.1 }}
                >
                  <p>{work.firstBeyt[0]}</p>
                  <p className="text-left">{work.firstBeyt[1]}</p>
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
                  <h3 className="font-semibold text-foreground">{work.title}</h3>
                  <span>{work.meter}</span>
                  <span className="mr-auto inline-flex items-center gap-1 font-medium text-primary group-hover:underline">
                    ورود به صفحه شعر
                    <ArrowLeft className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 pb-16 md:pb-24">
        <div className="container mx-auto grid max-w-6xl gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className={sectionTitle}>ویژگی‌های علمی و استانداردهای داده</h2>
            <p className="text-base text-muted-foreground">
              معیارهای طراحی‌شده برای زبان‌شناسی رایانشی، پردازش زبان طبیعی و دوره‌های تحصیلی دانشگاهی.
            </p>
          </div>
          <dl className="space-y-8 lg:col-span-8">
            {technicalSpecs.map((item) => (
              <div key={item.title}>
                <dt className="mb-1 text-lg font-semibold">{item.title}</dt>
                <dd className="max-w-[70ch] text-base text-muted-foreground">{item.desc}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <AcademicFaq />

      <section className="on-field bg-field px-4 py-16 text-center text-white md:py-20">
        <blockquote className="font-nastaliq text-3xl leading-[2.4] md:text-5xl md:leading-[2.3]">
          <p>به نام خداوند جان و خرد</p>
          <p>کزین برتر اندیشه برنگذرد</p>
        </blockquote>
        <p className="mt-6 text-sm text-field-muted">
          ابوالقاسم فردوسی، دیباچه شاهنامه (بحر متقارب مثمن محذوف)
        </p>
        <nav aria-label="پیوندهای بیشتر" className="mt-8 flex flex-wrap justify-center gap-x-2 text-sm">
          {[
            ["/embed", "ویجت وب"],
            ["/contribute", "افزودن مدخل"],
            ["/changelog", "تاریخچه تغییرات"],
          ].map(([href, label]) => (
            <Link
              key={href}
              href={href}
              className="inline-flex min-h-11 items-center px-3 underline decoration-white/40 underline-offset-8 hover:decoration-syl-long"
            >
              {label}
            </Link>
          ))}
        </nav>
      </section>
    </div>
  )
}
