"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { faDigits } from "@/lib/persian"
import { cn } from "@/lib/utils"

const TARGETS = [
  { label: "یک غزل حافظ", path: "/api/quotes/hafez?id=296" },
  { label: "جستجوی «عشق»", path: "/api/quotes/search?q=عشق&limit=3" },
  { label: "غزل ناموجود", path: "/api/quotes/hafez?id=9999" },
]

type Trace = {
  path: string
  status: number
  cache: string | null
  limit: string | null
  remaining: string | null
  time: string | null
  trip: number
}

const CACHE_TEXT: Record<string, string> = {
  HIT: "از کش خوانده شد",
  MISS: "در کش نبود",
  STALE: "پاسخ منقضی تحویل داده شد و در پس‌زمینه نو می‌شود",
}

export function RequestTrace() {
  const [target, setTarget] = useState(0)
  const [trace, setTrace] = useState<Trace | null>(null)
  const [busy, setBusy] = useState(false)
  const [failed, setFailed] = useState(false)

  const send = async () => {
    setBusy(true)
    setFailed(false)
    const path = TARGETS[target].path
    const started = performance.now()
    try {
      const res = await fetch(path, { cache: "no-store" })
      await res.text()
      setTrace({
        path,
        status: res.status,
        cache: res.headers.get("x-cache"),
        limit: res.headers.get("x-ratelimit-limit"),
        remaining: res.headers.get("x-ratelimit-remaining"),
        time: res.headers.get("x-response-time"),
        trip: Math.round(performance.now() - started),
      })
    } catch {
      setFailed(true)
    } finally {
      setBusy(false)
    }
  }

  const cached = trace?.cache === "HIT"
  const steps: Array<{ name: string; hint: string; result: string | null }> = [
    { name: "مسیریابی", hint: "الگوی نشانی پیدا می‌شود", result: trace && "مسیر پیدا شد" },
    {
      name: "سقف درخواست",
      hint: "سهم این نشانی اینترنتی بررسی می‌شود",
      result: trace?.remaining ? `${faDigits(trace.remaining)} از ${faDigits(trace.limit ?? "")} باقی مانده` : null,
    },
    { name: "کش", hint: "پاسخ آماده جستجو می‌شود", result: trace && (CACHE_TEXT[trace.cache ?? ""] ?? "این پاسخ کش نمی‌شود") },
    { name: "تابع مسیر", hint: "داده خوانده و پاسخ ساخته می‌شود", result: trace && (cached ? "نیازی به اجرا نبود" : "اجرا شد") },
    {
      name: "پاسخ",
      hint: "هدرها اضافه و زمان ثبت می‌شود",
      result: trace && `وضعیت ${faDigits(trace.status)}${trace.time ? `، ${faDigits(trace.time.replace("ms", ""))} میلی‌ثانیه` : ""}`,
    },
  ]

  return (
    <div className="rounded-lg border border-border bg-card p-4 sm:p-6">
      <div className="flex flex-wrap items-center gap-2">
        <div role="group" aria-label="درخواست نمونه" className="flex flex-wrap gap-2">
          {TARGETS.map((t, i) => (
            <button
              key={t.path}
              type="button"
              aria-pressed={target === i}
              onClick={() => {
                setTarget(i)
                setTrace(null)
              }}
              className={cn(
                "min-h-10 rounded-md border px-4 text-sm font-medium transition-colors",
                target === i
                  ? "border-primary bg-primary/10 text-foreground"
                  : "border-border text-muted-foreground hover:text-foreground",
              )}
            >
              {t.label}
            </button>
          ))}
        </div>
        <Button onClick={send} disabled={busy} className="h-10 px-5 sm:mr-auto">
          {busy ? "در حال ارسال…" : trace ? "ارسال دوباره" : "ارسال درخواست"}
        </Button>
      </div>

      <p className="mt-5 overflow-x-auto whitespace-nowrap font-mono text-sm text-muted-foreground" dir="ltr">
        GET {TARGETS[target].path}
      </p>

      <ol
        className="mt-3 grid gap-px overflow-hidden rounded-md border border-border bg-border md:grid-cols-5"
        aria-live="polite"
      >
        {steps.map((step, i) => {
          const skipped = i === 3 && cached
          return (
            <li key={step.name} className={cn("p-4", skipped ? "bg-muted" : "bg-card")}>
              <h3 className="font-semibold">{step.name}</h3>
              <p className={cn("mt-1 text-sm", step.result && !skipped ? "font-medium text-primary" : "text-muted-foreground")}>
                {step.result ?? step.hint}
              </p>
            </li>
          )
        })}
      </ol>

      {trace && (
        <p className="mt-4 text-sm text-muted-foreground">
          زمان رفت و برگشت تا مرورگر شما: {faDigits(trace.trip)} میلی‌ثانیه
        </p>
      )}
      {failed && (
        <p role="alert" className="mt-4 text-sm text-destructive">
          پاسخی دریافت نشد. اتصال را بررسی کنید و دوباره بفرستید.
        </p>
      )}
    </div>
  )
}
