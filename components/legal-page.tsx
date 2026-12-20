import type { ReactNode } from "react"
import { PageHeader, sectionTitle } from "@/components/page-header"

export type LegalSection = { id: string; title: string; body: ReactNode }

// قالب مشترک صفحه‌های حریم خصوصی و شرایط استفاده
export function LegalPage({
  title,
  lead,
  updated,
  metre,
  summary,
  sections,
}: {
  title: string
  lead: string
  updated: string
  metre: string
  summary: ReactNode[]
  sections: LegalSection[]
}) {
  return (
    <div className="bg-background">
      <PageHeader title={title} lead={lead} metre={metre}>
        <p className="text-sm text-field-muted">آخرین به‌روزرسانی: {updated}</p>
      </PageHeader>

      <div className="container mx-auto grid max-w-6xl gap-x-16 px-4 py-10 md:py-14 lg:grid-cols-[14rem_minmax(0,1fr)]">
        <nav aria-label="فهرست مطالب" className="hidden lg:block">
          <ul className="sticky top-24 space-y-1 text-sm">
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="block py-1.5 text-muted-foreground hover:text-primary">
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="max-w-3xl">
          <section aria-labelledby="summary" className="border-b border-border pb-8">
            <h2 id="summary" className={sectionTitle}>خلاصه</h2>
            <ul className="mt-3 list-disc space-y-1.5 pr-5 text-base marker:text-primary">
              {summary.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </section>

          {sections.map((s) => (
            <section
              key={s.id}
              id={s.id}
              className="scroll-mt-24 space-y-3 border-b border-border py-8 text-base last:border-b-0 [&_a]:text-primary [&_a]:underline-offset-4 hover:[&_a]:underline [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pr-5 [&_ul]:marker:text-primary"
            >
              <h2 className={sectionTitle}>{s.title}</h2>
              {s.body}
            </section>
          ))}
        </div>
      </div>
    </div>
  )
}

export function FactTable({ rows }: { rows: Array<[ReactNode, ReactNode]> }) {
  return (
    <dl className="divide-y divide-border border-y border-border">
      {rows.map(([term, value], i) => (
        <div key={i} className="grid gap-x-6 py-3 sm:grid-cols-[14rem_minmax(0,1fr)]">
          <dt className="font-semibold">{term}</dt>
          <dd className="text-muted-foreground">{value}</dd>
        </div>
      ))}
    </dl>
  )
}
