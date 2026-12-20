"use client"

import { useCallback, useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { fa } from "@/lib/persian"

type Stats = {
  uptime: number
  requests: { total: number }
  latency: { p50: number; p99: number }
  cache: { hitRate: number; size: number }
  rateLimit: { rejected: number }
  circuitBreaker: { state: string }
}

const STATE: Record<string, string> = {
  closed: "بسته (عادی)",
  open: "باز (متوقف)",
  "half-open": "نیمه‌باز (آزمایش)",
}
const NO_DATA = "هنوز داده‌ای نیست"
const ms = (n: number) => `${fa(Math.round(n * 100) / 100)} میلی‌ثانیه`

function uptime(milliseconds: number) {
  const min = Math.floor(milliseconds / 60000)
  if (min < 1) return "کمتر از یک دقیقه"
  if (min < 60) return `${fa(min)} دقیقه`
  return `${fa(Math.floor(min / 60))} ساعت و ${fa(min % 60)} دقیقه`
}

export function LiveStats() {
  const [stats, setStats] = useState<Stats | null>(null)
  const [failed, setFailed] = useState(false)

  const load = useCallback(async () => {
    try {
      const res = await fetch("/api/engine/stats", { cache: "no-store" })
      setStats((await res.json()).data.engine)
      setFailed(false)
    } catch {
      setFailed(true)
    }
  }, [])

  useEffect(() => {
    load()
  }, [load])

  if (failed)
    return (
      <p role="alert" className="text-destructive">
        آمار دریافت نشد.{" "}
        <button type="button" onClick={load} className="underline underline-offset-4">
          دوباره تلاش کنید
        </button>
      </p>
    )

  const seen = (stats?.requests.total ?? 0) > 0
  const rows: Array<[string, string]> = [
    ["زمان روشن بودن", stats ? uptime(stats.uptime) : ""],
    ["درخواست پردازش‌شده", stats ? fa(stats.requests.total) : ""],
    ["میانه زمان پاسخ", stats ? (seen ? ms(stats.latency.p50) : NO_DATA) : ""],
    ["صدک ۹۹ زمان پاسخ", stats ? (seen ? ms(stats.latency.p99) : NO_DATA) : ""],
    ["پاسخ از کش", stats ? (seen ? `${fa(Math.round(stats.cache.hitRate * 10) / 10)}٪` : NO_DATA) : ""],
    ["پاسخ‌های نگه‌داشته‌شده", stats ? fa(stats.cache.size) : ""],
    ["درخواست ردشده با سقف", stats ? fa(stats.rateLimit.rejected) : ""],
    ["مدار شکن", stats ? (STATE[stats.circuitBreaker.state] ?? stats.circuitBreaker.state) : ""],
  ]

  return (
    <div>
      <dl className="grid gap-x-12 border-t border-border sm:grid-cols-2" aria-busy={!stats}>
        {rows.map(([label, value]) => (
          <div key={label} className="flex min-h-12 items-baseline justify-between gap-4 border-b border-border py-3">
            <dt className="text-muted-foreground">{label}</dt>
            <dd className="text-left font-semibold">{value}</dd>
          </div>
        ))}
      </dl>
      <Button variant="outline" onClick={load} className="mt-5 h-10 px-5">
        به‌روزرسانی
      </Button>
    </div>
  )
}
