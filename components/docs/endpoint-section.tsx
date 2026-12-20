"use client"

import { useState } from "react"
import { CodeBlock, InlineCode } from "@/components/code-block"
import { Button } from "@/components/ui/button"
import type { Endpoint } from "@/lib/docs-content"
import { fa } from "@/lib/persian"

const MAX_PREVIEW = 6000

type Result = { status: number; ms: number; body: string; language: string }

function preview(text: string, contentType: string) {
  const isJson = contentType.includes("json")
  const body = isJson ? JSON.stringify(JSON.parse(text), null, 2) : text
  return {
    language: isJson ? "json" : "html",
    body: body.length > MAX_PREVIEW ? `${body.slice(0, MAX_PREVIEW)}\n...` : body,
  }
}

export function EndpointSection({ endpoint: e }: { endpoint: Endpoint }) {
  const [result, setResult] = useState<Result | null>(null)
  const [busy, setBusy] = useState(false)
  const [failed, setFailed] = useState(false)

  const run = async () => {
    setBusy(true)
    setFailed(false)
    try {
      const started = performance.now()
      const res = await fetch(e.sample, { cache: "no-store" })
      const text = await res.text()
      const ms = Math.round(performance.now() - started)
      setResult({ status: res.status, ms, ...preview(text, res.headers.get("content-type") ?? "") })
    } catch {
      setFailed(true)
    } finally {
      setBusy(false)
    }
  }

  return (
    <article id={e.id} className="scroll-mt-24 border-t border-border py-9">
      <h3 className="text-lg font-semibold">{e.title}</h3>
      <p className="mt-1 max-w-2xl text-muted-foreground">{e.desc}</p>

      <ul dir="ltr" className="mt-4 space-y-1 text-left font-mono text-sm">
        {e.paths.map((p) => (
          <li key={p} className="break-all">
            <span className="text-muted-foreground">GET</span> {p}
          </li>
        ))}
      </ul>

      {e.params && (
        <dl className="mt-6 divide-y divide-border border-y border-border">
          {e.params.map((p) => (
            <div key={p.name} className="grid gap-x-6 gap-y-1 py-3 sm:grid-cols-[11rem_1fr]">
              <dt className="flex flex-wrap items-center gap-2">
                <InlineCode>{p.name}</InlineCode>
                {p.required && <span className="text-sm text-primary">لازم</span>}
              </dt>
              <dd className="text-muted-foreground">
                {p.desc}
                {p.value && (
                  <>
                    {" "}
                    (پیش‌فرض <InlineCode>{p.value}</InlineCode>)
                  </>
                )}
              </dd>
            </div>
          ))}
        </dl>
      )}

      {e.note && <p className="mt-4 max-w-2xl text-sm text-muted-foreground">{e.note}</p>}

      <div className="mt-6 space-y-3">
        <CodeBlock language="bash" label="نمونه درخواست" code={`curl "https://pq.adicon.ir${encodeURI(e.sample)}"`} />
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <Button variant="outline" onClick={run} disabled={busy} className="h-10 px-5">
            {busy ? "در حال اجرا" : "اجرای نمونه"}
          </Button>
          <p role="status" className="text-sm text-muted-foreground">
            {failed
              ? "پاسخی دریافت نشد. دوباره تلاش کنید."
              : result && `کد ${fa(result.status)} در ${fa(result.ms)} میلی‌ثانیه`}
          </p>
        </div>
        {result && !failed && (
          <CodeBlock language={result.language} label="پاسخ" code={result.body} maxHeight="24rem" />
        )}
      </div>
    </article>
  )
}
