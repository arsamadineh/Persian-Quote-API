import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { PageHeader } from "@/components/page-header"
import { fa, faDigits } from "@/lib/persian"
import { APHORISMS_SLUG, ERA_NAMES, getPoet, worksOf } from "@/lib/poets"

const PAGE_SIZE = 30

type Props = { params: Promise<{ id: string }>; searchParams: Promise<{ page?: string }> }

function formatDate(date: any): string | null {
  if (!date) return null
  if (typeof date !== "object") return faDigits(date)
  if (date.year_jalali) return `${faDigits(date.year_jalali)} خورشیدی`
  if (date.year_gregorian) return `${faDigits(date.year_gregorian)} میلادی`
  if (date.century_hijri) return `سده ${faDigits(date.century_hijri)} هجری`
  return null
}

const nameOf = (poet: any): string => (poet.slug === APHORISMS_SLUG ? "سخنان بزرگان" : poet.name_persian)

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const poet = getPoet((await params).id) as any
  if (!poet) return { title: "شاعر پیدا نشد" }
  return {
    title: nameOf(poet),
    description:
      poet.slug === APHORISMS_SLUG ? "سخنان کوتاه بزرگان به زبان فارسی." : `آثار ${poet.name_persian}. ${poet.bio_persian}`,
    alternates: { canonical: `/poets/${poet.slug}` },
  }
}

const pageLink =
  "inline-flex h-11 items-center rounded-md border border-border px-5 font-medium transition-colors hover:border-foreground/40"

export default async function PoetPage({ params, searchParams }: Props) {
  const poet = getPoet((await params).id) as any
  if (!poet) notFound()

  const aphorisms = poet.slug === APHORISMS_SLUG
  const works = worksOf(poet.slug) as any[]
  const pages = Math.max(1, Math.ceil(works.length / PAGE_SIZE))
  const page = Math.min(pages, Math.max(1, Math.floor(Number((await searchParams).page)) || 1))
  const birth = formatDate(poet.birth)
  const death = formatDate(poet.death)
  const facts = [
    !aphorisms && ERA_NAMES[poet.era],
    birth && `زادهٔ ${birth}`,
    death && `درگذشتهٔ ${death}`,
    `${fa(works.length)} ${aphorisms ? "سخن" : "اثر"}`,
  ].filter(Boolean) as string[]
  const pageHref = (n: number) => (n === 1 ? `/poets/${poet.slug}` : `/poets/${poet.slug}?page=${n}`)

  return (
    <div className="bg-background">
      <PageHeader
        title={nameOf(poet)}
        metre="U-- U-- U-- U--"
        lead={
          aphorisms
            ? "سخنان کوتاه نویسندگان، اندیشمندان و چهره‌های تاریخی به زبان فارسی."
            : poet.bio_persian
        }
      >
        <ul className="flex flex-wrap gap-x-6 gap-y-1 text-sm text-field-muted">
          {facts.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
      </PageHeader>

      <div className="container mx-auto max-w-6xl px-4 py-10 md:py-14">
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-3">
          <h2 className="font-kufi text-xl font-bold leading-relaxed md:text-2xl">{aphorisms ? "سخنان" : "آثار"}</h2>
          <Link href="/poets" className="text-sm font-medium text-primary underline-offset-4 hover:underline">
            همه شاعران
          </Link>
        </div>

        <ul className="divide-y divide-border border-y border-border">
          {works.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE).map((w) => (
            <li key={w.id}>
              <Link
                href={`/p/${encodeURIComponent(w.id)}`}
                className="group block px-2 py-5 transition-colors hover:bg-secondary/60 sm:px-4"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <h3 className="font-semibold group-hover:text-primary">{faDigits(w.title)}</h3>
                  <span className="text-sm text-muted-foreground">{aphorisms ? w.poet_name : w.collection_title}</span>
                </div>
                <div
                  className={`mt-1 grid gap-x-10 font-naskh text-lg leading-loose text-foreground/85 ${aphorisms ? "" : "md:grid-cols-2"}`}
                >
                  {((w.stanzas ?? []).flat() as string[]).slice(0, 2).map((line, i) => (
                    <p key={i} className="line-clamp-2">
                      {line}
                    </p>
                  ))}
                </div>
              </Link>
            </li>
          ))}
        </ul>

        {pages > 1 && (
          <nav aria-label="صفحه‌ها" className="mt-8 flex items-center justify-between gap-4">
            {page > 1 ? (
              <Link href={pageHref(page - 1)} className={pageLink}>
                صفحه قبل
              </Link>
            ) : (
              <span />
            )}
            <span className="text-sm text-muted-foreground">
              صفحه {fa(page)} از {fa(pages)}
            </span>
            {page < pages ? (
              <Link href={pageHref(page + 1)} className={pageLink}>
                صفحه بعد
              </Link>
            ) : (
              <span />
            )}
          </nav>
        )}
      </div>
    </div>
  )
}
