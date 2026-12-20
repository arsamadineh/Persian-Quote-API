"use client"

import { useEffect, useMemo, useState } from "react"
import { CodeBlock } from "@/components/code-block"
import { PageHeader, sectionTitle } from "@/components/page-header"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { PoetCombobox } from "@/components/ui/poet-combobox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { cn } from "@/lib/utils"

const SITE = "https://pq.adicon.ir"

const THEMES = [
  ["default", "ساده"],
  ["classic", "کاغذی"],
  ["elegant", "تیره"],
  ["minimal", "بی‌قاب"],
  ["modern", "کهربایی"],
] as const

const SIZES = [
  ["small", "کوچک", 320, 400],
  ["medium", "متوسط", 420, 500],
  ["large", "بزرگ", 540, 640],
] as const

type Config = {
  theme: string
  size: string
  poet: string
  category: string
  source: boolean
  badge: boolean
  auto: boolean
  seconds: number
}

const INITIAL: Config = {
  theme: "default",
  size: "medium",
  poet: "",
  category: "",
  source: true,
  badge: false,
  auto: false,
  seconds: 30,
}

async function items(url: string): Promise<any[]> {
  try {
    const json = await (await fetch(url)).json()
    return json.items ?? json.data ?? []
  } catch {
    return []
  }
}

function Choice({
  label,
  options,
  value,
  onChange,
}: {
  label: string
  options: ReadonlyArray<readonly [string, string, ...unknown[]]>
  value: string
  onChange: (value: string) => void
}) {
  return (
    <fieldset>
      <legend className="mb-2 text-sm font-medium">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map(([id, name]) => (
          <button
            key={id}
            type="button"
            aria-pressed={value === id}
            onClick={() => onChange(id)}
            className={cn(
              "min-h-10 rounded-md border px-4 text-sm font-medium transition-colors",
              value === id
                ? "border-primary bg-primary/10 text-foreground"
                : "border-border text-muted-foreground hover:text-foreground",
            )}
          >
            {name}
          </button>
        ))}
      </div>
    </fieldset>
  )
}

function Toggle({ id, label, checked, onChange }: { id: string; label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <div className="flex min-h-12 items-center justify-between gap-4 py-2">
      <Label htmlFor={id} className="cursor-pointer">
        {label}
      </Label>
      <div dir="ltr">
        <Switch id={id} checked={checked} onCheckedChange={onChange} />
      </div>
    </div>
  )
}

export default function EmbedPage() {
  const [config, setConfig] = useState(INITIAL)
  const [poets, setPoets] = useState<any[]>([])
  const [categories, setCategories] = useState<any[]>([])
  const [round, setRound] = useState(0)
  const set = (patch: Partial<Config>) => setConfig((c) => ({ ...c, ...patch }))

  useEffect(() => {
    items("/v1/poets").then((list) => setPoets(list.filter((p) => p.slug !== "general")))
    items("/api/categories").then(setCategories)
  }, [])

  const query = useMemo(() => {
    const p = new URLSearchParams()
    if (config.theme !== "default") p.set("theme", config.theme)
    if (config.size !== "medium") p.set("size", config.size)
    if (config.poet) p.set("poet", config.poet)
    if (config.category) p.set("category", config.category)
    if (!config.source) p.set("source", "false")
    if (!config.badge) p.set("category_badge", "false")
    if (config.auto) {
      p.set("auto_refresh", "true")
      p.set("refresh_interval", String(config.seconds * 1000))
    }
    const s = p.toString()
    return s ? `?${s}` : ""
  }, [config])

  const [, , width, height] = SIZES.find(([id]) => id === config.size)!
  const url = `${SITE}/api/embed${query}`
  const code = `<iframe
  src="${url.replace(/&/g, "&amp;")}"
  title="شعر فارسی"
  width="100%"
  height="${height}"
  style="border:0;max-width:${width}px"
  loading="lazy"
></iframe>`

  return (
    <div className="bg-background">
      <PageHeader
        title="ویجت شعر برای سایت شما"
        metre="U-- U-- U-- U-"
        lead="ظاهر و محتوای ویجت را انتخاب کنید، نتیجه واقعی را ببینید و کد آماده را در صفحه خود بگذارید."
      />

      <div className="container mx-auto grid max-w-6xl gap-10 px-4 py-10 md:py-14 lg:grid-cols-12 lg:gap-14">
        <form className="space-y-6 lg:col-span-5" onSubmit={(e) => e.preventDefault()}>
          <h2 className={sectionTitle}>تنظیمات</h2>
          <Choice label="ظاهر" options={THEMES} value={config.theme} onChange={(theme) => set({ theme })} />
          <Choice label="اندازه" options={SIZES} value={config.size} onChange={(size) => set({ size })} />

          <div className="space-y-2">
            <Label>شاعر</Label>
            <PoetCombobox
              options={poets.map((p) => ({ value: p.name_persian, label: p.name_persian, count: p.stats?.works_count ?? 0 }))}
              value={config.poet || "all"}
              onChange={(v) => set({ poet: v === "all" ? "" : v, category: "" })}
              allLabel="همه شاعران"
              placeholder="شاعر را انتخاب کنید"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="category">موضوع</Label>
            <Select
              value={config.category || "all"}
              onValueChange={(v) => set({ category: v === "all" ? "" : v, poet: "" })}
            >
              <SelectTrigger id="category" className="h-11 w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">همه موضوع‌ها</SelectItem>
                {categories.map((c) => (
                  <SelectItem key={c.name_persian} value={c.name_persian}>
                    {c.name_persian}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <p className="text-sm text-muted-foreground">شاعر و موضوع را با هم نمی‌توان محدود کرد.</p>
          </div>

          <div className="divide-y divide-border border-y border-border">
            <Toggle id="source" label="نمایش نام کتاب یا منبع" checked={config.source} onChange={(source) => set({ source })} />
            <Toggle id="badge" label="نمایش موضوع" checked={config.badge} onChange={(badge) => set({ badge })} />
            <Toggle id="auto" label="شعر تازه به صورت خودکار" checked={config.auto} onChange={(auto) => set({ auto })} />
            {config.auto && (
              <div className="flex min-h-12 items-center justify-between gap-4 py-2">
                <Label htmlFor="seconds">فاصله، ثانیه (۱۰ تا ۳۶۰۰)</Label>
                <Input
                  id="seconds"
                  type="number"
                  dir="ltr"
                  min={10}
                  max={3600}
                  defaultValue={config.seconds}
                  onChange={(e) => set({ seconds: Math.min(3600, Math.max(10, Number(e.target.value) || 30)) })}
                  className="h-10 w-28 text-center"
                />
              </div>
            )}
          </div>
        </form>

        <div className="min-w-0 space-y-8 lg:col-span-7">
          <section aria-labelledby="preview">
            <div className="mb-3 flex items-center justify-between gap-4">
              <h2 id="preview" className={sectionTitle}>
                پیش‌نمایش
              </h2>
              <Button variant="outline" className="h-10 px-4" onClick={() => setRound((r) => r + 1)}>
                شعر دیگر
              </Button>
            </div>
            <div className="flex justify-center rounded-lg bg-secondary p-4 sm:p-8">
              <iframe
                key={`${query}-${round}`}
                src={`/api/embed${query}`}
                title="پیش‌نمایش ویجت"
                height={height}
                style={{ maxWidth: width }}
                className="w-full border-0"
              />
            </div>
          </section>

          <section aria-labelledby="code">
            <h2 id="code" className={`mb-3 ${sectionTitle}`}>
              کد ویجت
            </h2>
            <CodeBlock code={code} language="html" label="HTML" liveUrl={url} />
            <p className="mt-3 text-sm text-muted-foreground">
              در برنامه موبایل می‌توانید نشانی داخل src را مستقیم در WebView باز کنید.
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}
