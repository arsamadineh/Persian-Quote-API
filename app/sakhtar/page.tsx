import { CodeBlock, InlineCode } from "@/components/code-block"
import { LiveStats } from "@/components/engine/live-stats"
import { RequestTrace } from "@/components/engine/request-trace"
import { PageHeader, sectionTitle } from "@/components/page-header"
import { ENGINE_VERSION } from "@/lib/engine/version"
import { faDigits } from "@/lib/persian"

const REPO = "https://github.com/arsamadineh/tigh"

const MODULES = [
  {
    name: "TighRadixRouter",
    title: "مسیریاب درختی فشرده",
    desc: "مسیرها در یک درخت پیشوندی نگه داشته می‌شوند. پارامتر پویا، wildcard و نشانی فارسی را می‌پذیرد.",
  },
  {
    name: "PrebuiltCache",
    title: "کش پاسخ آماده",
    desc: "بایت‌های پاسخ را نگه می‌دارد تا در هر درخواست دوباره JSON ساخته نشود. حذف مدخل‌های کم‌مصرف با صف‌های FIFO است و درخواست‌های هم‌زمان یک مسیر فقط یک بار اجرا می‌شوند.",
  },
  {
    name: "TighGcraRateLimiter",
    title: "محدودساز نرخ",
    desc: "با الگوریتم GCRA درخواست‌ها را یکنواخت پخش می‌کند و باقی‌مانده سهم را در هدرهای RateLimit می‌نویسد.",
  },
  {
    name: "TighCircuitBreaker",
    title: "مدار شکن",
    desc: "پس از چند خطای پیاپی مسیر را موقت می‌بندد، سپس با چند درخواست آزمایشی دوباره باز می‌کند.",
  },
  {
    name: "TighMetrics",
    title: "متریک",
    desc: "صدک‌های زمان پاسخ را با DDSketch و حافظه محدود حساب می‌کند و خروجی Prometheus دارد.",
  },
  {
    name: "tigh/adapters",
    title: "اداپتورها",
    desc: "همان مسیرها روی Next.js، Bun، Node.js و Cloudflare Workers اجرا می‌شوند.",
  },
]

const NEW_IN_2 = [
  "پاسخ منقضی هم‌زمان با نوسازی در پس‌زمینه تحویل داده می‌شود (SWR).",
  "مدخل‌های کش برچسب می‌گیرند و با هم پاک می‌شوند.",
  "هر مسیر می‌تواند سقف درخواست و مدار جداگانه داشته باشد.",
  "بررسی سلامت وابستگی‌ها و کلید توقف سرویس اضافه شد.",
  "هدرهای پاسخ هنگام خواندن از کش حفظ می‌شوند.",
]

const SAMPLE = `import { TighEngine, jsonBody } from "tigh"
import { createNextHandler } from "tigh/adapters/next"

const engine = new TighEngine({
  rateLimit: { maxRequests: 120, windowMs: 60_000 },
})

engine.get(
  "/api/poems/[id]",
  async (req) => jsonBody(await loadPoem(req.params.id)),
  { cache: { ttl: 30_000, swr: 300_000, tags: ["poems"] } },
)

export const GET = createNextHandler(engine)`

export default function SakhtarPage() {
  return (
    <div className="bg-background">
      <PageHeader
        title="موتور تیغ"
        metre="U--- U--- U--- U---"
        lead="درخواست‌های API این سرویس از موتور تیغ می‌گذرند. تیغ بسته‌ای متن‌باز با TypeScript است که مسیریابی، کش، سقف درخواست و مدیریت خطا را بدون وابستگی دیگری انجام می‌دهد."
      >
        <div className="flex flex-wrap items-center gap-3">
          <a
            href={REPO}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center rounded-md bg-syl-long px-5 font-medium text-syl-ink hover:bg-white"
          >
            مخزن تیغ در گیت‌هاب
          </a>
          <a
            href={`${REPO}/releases/tag/v${ENGINE_VERSION}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center rounded-md border border-white/50 px-5 hover:bg-white/10"
          >
            نسخه {faDigits(ENGINE_VERSION)}
          </a>
        </div>
      </PageHeader>

      <div className="container mx-auto max-w-6xl space-y-16 px-4 py-12 md:space-y-24 md:py-16">
        <section aria-labelledby="trace">
          <h2 id="trace" className={sectionTitle}>
            مسیر یک درخواست
          </h2>
          <p className="mb-6 mt-2 max-w-2xl text-muted-foreground">
            یک درخواست واقعی بفرستید و ببینید موتور در هر مرحله چه پاسخی می‌دهد. اگر دوباره بفرستید، پاسخ معمولا از کش
            می‌آید.
          </p>
          <RequestTrace />
        </section>

        <section aria-labelledby="modules" className="grid gap-6 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <h2 id="modules" className={sectionTitle}>
              بخش‌های موتور
            </h2>
            <p className="mt-2 text-muted-foreground">مسیریاب، کش، محدودساز و مدار شکن را جداگانه هم می‌توان به کار برد.</p>
          </div>
          <dl className="divide-y divide-border border-y border-border lg:col-span-8">
            {MODULES.map((m) => (
              <div key={m.name} className="py-5">
                <dt className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <span className="text-lg font-semibold">{m.title}</span>
                  <code dir="ltr" className="font-mono text-sm text-muted-foreground">
                    {m.name}
                  </code>
                </dt>
                <dd className="mt-1 text-muted-foreground">{m.desc}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="live">
          <h2 id="live" className={sectionTitle}>
            وضعیت زنده
          </h2>
          <p className="mb-6 mt-2 max-w-2xl text-muted-foreground">
            این اعداد فقط به همین نمونه در حال اجرا مربوط است و با راه‌اندازی دوباره سرویس صفر می‌شود.
          </p>
          <LiveStats />
        </section>

        <section aria-labelledby="use" className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <h2 id="use" className={sectionTitle}>
              تازه‌های نسخه ۲
            </h2>
            <ul className="mt-3 list-disc space-y-2 pr-5 marker:text-primary">
              {NEW_IN_2.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="mt-5 text-muted-foreground">
              در این پروژه، موتور در <InlineCode>lib/engine/instance.ts</InlineCode> پیکربندی و مسیرهای{" "}
              <InlineCode>/api</InlineCode> در <InlineCode>lib/engine/routes.ts</InlineCode> ثبت می‌شود.
            </p>
          </div>
          <div className="min-w-0 space-y-4 lg:col-span-7">
            <CodeBlock
              language="bash"
              label="نصب"
              code={`bun add ${REPO}/releases/download/v${ENGINE_VERSION}/tigh-${ENGINE_VERSION}.tgz`}
            />
            <CodeBlock language="typescript" filename="app/api/poems/[id]/route.ts" code={SAMPLE} />
          </div>
        </section>
      </div>
    </div>
  )
}
