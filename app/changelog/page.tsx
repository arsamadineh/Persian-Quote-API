import { PageHeader } from "@/components/page-header"
import { CHANGELOG, CHANGE_TYPES, type ChangeType, type ChangelogVersion } from "@/lib/changelog"
import { fa, latinDigits } from "@/lib/persian"

const anchor = (v: ChangelogVersion) => `v${latinDigits(v.version)}`

function groupByType(version: ChangelogVersion) {
  return (Object.keys(CHANGE_TYPES) as ChangeType[])
    .sort((a, b) => CHANGE_TYPES[a].order - CHANGE_TYPES[b].order)
    .map((type) => ({ type, items: version.changes.filter((c) => c.type === type) }))
    .filter((g) => g.items.length > 0)
}

function Changes({ version }: { version: ChangelogVersion }) {
  return (
    <div className="space-y-5">
      {groupByType(version).map((group) => (
        <div key={group.type} className="grid gap-x-6 gap-y-1 sm:grid-cols-[6rem_minmax(0,1fr)]">
          <h3 className="text-sm font-semibold text-primary sm:pt-0.5">{CHANGE_TYPES[group.type].label}</h3>
          <ul className="space-y-2 text-base">
            {group.items.map((item, i) => (
              <li key={i}>{item.description}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}

// نسخه‌های هر سال کنار هم می‌آیند؛ نسخه‌های تازه باز و بقیه بسته‌اند.
const OPEN_COUNT = 3
const years = [...new Set(CHANGELOG.map((v) => v.date.split(" ").at(-1)!))]

export default function ChangelogPage() {
  return (
    <div className="bg-background">
      <PageHeader
        title="تاریخچه تغییرات"
        lead={`${fa(CHANGELOG.length)} نسخه از آغاز پروژه تا امروز. برای دیدن جزئیات هر نسخه روی آن بزنید.`}
        metre="--U- --U- --U- --U-"
      >
        <nav aria-label="سال‌ها" className="flex flex-wrap gap-2">
          {years.map((y) => (
            <a
              key={y}
              href={`#y${latinDigits(y)}`}
              className="inline-flex h-10 items-center rounded-md border border-white/40 px-4 text-sm hover:bg-white/10"
            >
              سال {y}
            </a>
          ))}
        </nav>
      </PageHeader>

      <div className="container mx-auto max-w-6xl px-4 py-10 md:py-14">
        {years.map((y) => (
          <section key={y} id={`y${latinDigits(y)}`} className="mb-12 scroll-mt-20 lg:grid lg:grid-cols-[10rem_minmax(0,1fr)] lg:gap-10">
            <h2 className="mb-3 text-2xl font-bold lg:sticky lg:top-24 lg:self-start">{y}</h2>
            <div className="divide-y divide-border border-y border-border">
              {CHANGELOG.filter((v) => v.date.endsWith(y)).map((version) => (
                <details
                  key={version.version}
                  id={anchor(version)}
                  open={CHANGELOG.indexOf(version) < OPEN_COUNT}
                  className="group scroll-mt-20"
                >
                  <summary className="flex min-h-12 cursor-pointer flex-wrap items-baseline gap-x-4 gap-y-0.5 py-3 hover:text-primary">
                    <span className="min-w-16 text-lg font-bold">{version.version}</span>
                    <span className="text-sm text-muted-foreground">{version.date}</span>
                    <span className="line-clamp-1 min-w-0 basis-full text-sm text-muted-foreground group-open:hidden md:flex-1 md:basis-0">
                      {version.changes[0]?.description}
                    </span>
                    <span className="mr-auto text-sm text-muted-foreground group-open:block max-md:hidden">
                      {fa(version.changes.length)} تغییر
                    </span>
                  </summary>
                  <div className="pb-8 pt-2">
                    <Changes version={version} />
                  </div>
                </details>
              ))}
            </div>
          </section>
        ))}

        <section className="max-w-2xl lg:mr-[12.5rem]">
          <h2 className="font-kufi text-xl font-bold leading-relaxed">حمایت از پروژه</h2>
          <p className="mt-2 text-muted-foreground">
            هزینه ساخت و نگهداری این پروژه را آرسام آدینه می‌پردازد. اگر برایتان مفید بوده، می‌توانید او را به یک قهوه
            مهمان کنید.
          </p>
          <a
            href="https://www.coffeebede.com/arsamadineh"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex h-11 items-center rounded-md bg-primary px-5 font-medium text-primary-foreground hover:bg-primary/90"
          >
            خرید قهوه
          </a>
        </section>
      </div>
    </div>
  )
}
