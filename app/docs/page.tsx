import type { ReactNode } from "react"
import Link from "next/link"
import { CodeBlock, InlineCode } from "@/components/code-block"
import { EndpointSection } from "@/components/docs/endpoint-section"
import { OpenCommandBar, Toc, type TocItem } from "@/components/docs/toc"
import { PageHeader, sectionTitle } from "@/components/page-header"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { API_ENDPOINTS, PROMPTS, V1_ENDPOINTS } from "@/lib/docs-content"
import { fa } from "@/lib/persian"

const TOC: TocItem[] = [
  { id: "quickstart", label: "شروع سریع" },
  { id: "auth", label: "دسترسی و سقف درخواست" },
  { id: "api", label: "اندپوینت‌های \u2066/api\u2069", children: API_ENDPOINTS.map((e) => ({ id: e.id, label: e.title })) },
  { id: "v1", label: "اندپوینت‌های \u2066/v1\u2069", children: V1_ENDPOINTS.map((e) => ({ id: e.id, label: e.title })) },
  { id: "errors", label: "خطاها" },
  { id: "engine", label: "موتور تیغ" },
  { id: "self-host", label: "راه‌اندازی نسخه خودتان" },
  { id: "ai-prompts", label: "پرامپت‌های آماده" },
  { id: "troubleshoot", label: "عیب‌یابی" },
]

const QUICKSTART = [
  {
    id: "curl",
    label: "cURL",
    language: "bash",
    code: `curl "https://pq.adicon.ir/api/quotes/hafez?random=true&limit=1"`,
  },
  {
    id: "js",
    label: "JavaScript",
    language: "javascript",
    code: `const res = await fetch("https://pq.adicon.ir/api/quotes/hafez?random=true&limit=1")
if (!res.ok) throw new Error(\`HTTP \${res.status}\`)

const { data } = await res.json()
for (const [first, second] of data[0].verses) {
  console.log(first, "/", second)
}`,
  },
  {
    id: "py",
    label: "Python",
    language: "python",
    code: `import requests

res = requests.get(
    "https://pq.adicon.ir/api/quotes/hafez",
    params={"random": "true", "limit": 1},
    timeout=10,
)
res.raise_for_status()

for first, second in res.json()["data"][0]["verses"]:
    print(first, "/", second)`,
  },
]

const ERRORS: Array<[string, string]> = [
  ["200", "درخواست موفق. اگر چیزی پیدا نشود، data یک آرایه خالی است."],
  ["404", "مسیر یا شناسه وجود ندارد."],
  ["429", "سقف درخواست پر شده است. به اندازه هدر Retry-After صبر کنید."],
  ["500", "خطای داخلی سرویس."],
  ["503", "مدار شکن باز است و سرویس چند ثانیه درخواست نمی‌پذیرد."],
]

const TROUBLES: Array<[string, ReactNode]> = [
  [
    "همیشه یک پاسخ تصادفی یکسان می‌آید",
    <>
      پاسخ‌های <InlineCode>/api</InlineCode> تا یک دقیقه در کش می‌مانند. برای شعر تازه در هر درخواست از{" "}
      <InlineCode>/v1/works/random</InlineCode> یا <InlineCode>/v1/fal</InlineCode> استفاده کنید.
    </>,
  ],
  [
    "متن فارسی به هم ریخته است",
    <>
      پاسخ با UTF-8 فرستاده می‌شود. کدگذاری فایل یا ترمینال خود را UTF-8 کنید و در صفحه وب{" "}
      <InlineCode>{'dir="rtl"'}</InlineCode> بگذارید.
    </>,
  ],
  [
    "جستجوی فارسی در خط فرمان کار نمی‌کند",
    <>
      متن فارسی داخل نشانی باید percent-encode شود. در cURL می‌توانید از <InlineCode>-G --data-urlencode</InlineCode>{" "}
      کمک بگیرید.
    </>,
  ],
  [
    "سطرهای شعر نو درست شکسته نشده است",
    <>
      مقدار <InlineCode>lines=raw</InlineCode> متن خام منبع را می‌دهد تا خودتان سطربندی کنید.
    </>,
  ],
]

function Section({ id, title, lead, children }: { id: string; title: ReactNode; lead?: ReactNode; children: ReactNode }) {
  return (
    <section aria-labelledby={id}>
      <h2 id={id} className={`${sectionTitle} scroll-mt-24`}>
        {title}
      </h2>
      {lead && <p className="mt-2 max-w-2xl text-muted-foreground">{lead}</p>}
      <div className="mt-6">{children}</div>
    </section>
  )
}

const path = (p: string) => (
  <bdi dir="ltr" className="font-mono">
    {p}
  </bdi>
)

export default function DocsPage() {
  return (
    <div className="bg-background">
      <PageHeader
        title="مستندات"
        metre="--U-U- --U-U- --U-U-"
        lead="راهنمای استفاده از API شعر فارسی. هر نمونه را می‌توانید همین‌جا اجرا کنید و پاسخ واقعی سرویس را ببینید."
      >
        <OpenCommandBar className="flex h-12 w-full max-w-md items-center justify-between rounded-md border border-white/50 px-4 text-field-muted hover:bg-white/10 hover:text-white" />
      </PageHeader>

      <div className="container mx-auto grid max-w-6xl gap-x-12 px-4 py-12 md:py-16 lg:grid-cols-[14rem_minmax(0,1fr)]">
        <nav aria-label="فهرست صفحه" className="hidden lg:block">
          <div className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto pb-6">
            <Toc items={TOC} />
          </div>
        </nav>
        <details className="mb-10 border-y border-border py-3 lg:hidden">
          <summary className="min-h-8 cursor-pointer font-semibold">فهرست صفحه</summary>
          <nav aria-label="فهرست صفحه" className="mt-2">
            <Toc items={TOC} />
          </nav>
        </details>

        <div className="min-w-0 space-y-16 md:space-y-20">
          <Section
            id="quickstart"
            title="شروع سریع"
            lead="این درخواست یک غزل حافظ می‌دهد. هر بیت یک جفت مصراع در آرایه verses است."
          >
            <Tabs defaultValue="curl" dir="rtl">
              <TabsList className="mb-2 h-11">
                {QUICKSTART.map((t) => (
                  <TabsTrigger key={t.id} value={t.id} className="px-4">
                    {t.label}
                  </TabsTrigger>
                ))}
              </TabsList>
              {QUICKSTART.map((t) => (
                <TabsContent key={t.id} value={t.id}>
                  <CodeBlock language={t.language} label="نمونه" code={t.code} />
                </TabsContent>
              ))}
            </Tabs>
            <p className="mt-4 text-muted-foreground">
              برای زبان‌های دیگر، صفحه{" "}
              <Link href="/examples" className="text-primary underline underline-offset-4">
                نمونه کد
              </Link>{" "}
              را ببینید.
            </p>
          </Section>

          <Section
            id="auth"
            title="دسترسی و سقف درخواست"
            lead="کلید و ثبت‌نام لازم نیست. همه اندپوینت‌ها با GET کار می‌کنند و از مرورگر هم می‌توان آن‌ها را صدا زد."
          >
            <dl className="divide-y divide-border border-y border-border">
              <div className="grid gap-x-6 gap-y-1 py-3 sm:grid-cols-[11rem_1fr]">
                <dt>{path("/api")}</dt>
                <dd className="text-muted-foreground">۱۲۰ درخواست در دقیقه برای هر نشانی اینترنتی</dd>
              </div>
              <div className="grid gap-x-6 gap-y-1 py-3 sm:grid-cols-[11rem_1fr]">
                <dt>{path("/v1")}</dt>
                <dd className="text-muted-foreground">۱۰۰ درخواست در دقیقه برای هر نشانی اینترنتی</dd>
              </div>
            </dl>
            <p className="mt-4 max-w-2xl text-muted-foreground">
              سهم باقی‌مانده در هدرهای <InlineCode>RateLimit</InlineCode> هر پاسخ نوشته می‌شود. حقوق نشر هر اثر جداست؛ پیش
              از انتشار شعر شاعران معاصر،{" "}
              <Link href="/terms" className="text-primary underline underline-offset-4">
                شرایط استفاده
              </Link>{" "}
              را بخوانید.
            </p>
          </Section>

          <Section
            id="api"
            title={<>اندپوینت‌های {path("/api")}</>}
            lead="ساده‌ترین راه گرفتن شعر و سخن. پاسخ‌ها فیلدهای success، data و count دارند و فهرست‌ها total، page و limit را هم برمی‌گردانند."
          >
            {API_ENDPOINTS.map((e) => (
              <EndpointSection key={e.id} endpoint={e} />
            ))}
          </Section>

          <Section
            id="v1"
            title={<>اندپوینت‌های {path("/v1")}</>}
            lead="داده ساختاریافته برای پژوهش و برنامه‌های بزرگ‌تر: شناسه پایدار، بندهای جداشده، قالب و وزن."
          >
            {V1_ENDPOINTS.map((e) => (
              <EndpointSection key={e.id} endpoint={e} />
            ))}
          </Section>

          <Section
            id="errors"
            title="خطاها"
            lead={
              <>
                خطاهای {path("/v1")} با قالب <InlineCode>application/problem+json</InlineCode> برمی‌گردند.
              </>
            }
          >
            <dl className="divide-y divide-border border-y border-border">
              {ERRORS.map(([code, desc]) => (
                <div key={code} className="grid grid-cols-[4rem_1fr] gap-4 py-3">
                  <dt dir="ltr" className="text-right font-mono font-semibold">
                    {code}
                  </dt>
                  <dd className="text-muted-foreground">{desc}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-6">
              <CodeBlock
                language="json"
                label="نمونه خطا"
                code={`{
  "type": "https://pq.adicon.ir/problems/generic",
  "title": "Not Found",
  "status": 404,
  "detail": "Work hafez.0 not found"
}`}
              />
            </div>
          </Section>

          <Section
            id="engine"
            title="موتور تیغ"
            lead="مسیریابی، کش، سقف درخواست و مدیریت خطای این سرویس با بسته متن‌باز تیغ انجام می‌شود."
          >
            <p className="max-w-2xl">
              بخش‌های موتور، آمار زنده و روش نصب آن در{" "}
              <Link href="/sakhtar" className="text-primary underline underline-offset-4">
                صفحه موتور تیغ
              </Link>{" "}
              آمده است. هدر <InlineCode>X-Cache</InlineCode> در هر پاسخ نشان می‌دهد که پاسخ از کش آمده است یا نه.
            </p>
          </Section>

          <Section
            id="self-host"
            title="راه‌اندازی نسخه خودتان"
            lead="داده‌ها همراه مخزن هستند و پایگاه داده یا متغیر محیطی لازم نیست. به Bun نیاز دارید."
          >
            <CodeBlock
              language="bash"
              label="نصب و اجرا"
              code={`git clone https://github.com/arsamadineh/Persian-Quote-API.git
cd Persian-Quote-API
bun install
bun run dev

# production
bun run build
bun run start`}
            />
            <dl className="mt-6 divide-y divide-border border-y border-border">
              {[
                ["lib/engine/instance.ts", "سقف درخواست، اندازه کش و مدار شکن"],
                ["lib/engine/routes.ts", "مسیرهای \u2066/api\u2069"],
                ["packages/core", "مسیرهای \u2066/v1\u2069"],
                ["lib/data", "داده و جستجوی \u2066/api\u2069"],
                ["data/canonical", "داده ساختاریافته \u2066/v1\u2069"],
              ].map(([file, desc]) => (
                <div key={file} className="grid gap-x-6 gap-y-1 py-3 sm:grid-cols-[16rem_1fr]">
                  <dt>
                    <InlineCode>{file}</InlineCode>
                  </dt>
                  <dd className="text-muted-foreground">{desc}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 max-w-2xl text-muted-foreground">
              پروژه یک برنامه معمولی Next.js است و روی هر میزبان سازگار با آن اجرا می‌شود. برای اصلاح یا افزودن شعر از صفحه{" "}
              <Link href="/contribute" className="text-primary underline underline-offset-4">
                مشارکت
              </Link>{" "}
              شروع کنید.
            </p>
          </Section>

          <Section
            id="ai-prompts"
            title="پرامپت‌های آماده"
            lead="اگر با دستیار کدنویسی کار می‌کنید، یکی از این متن‌ها را کپی کنید. نشانی، ساختار پاسخ و سقف درخواست در آن‌ها نوشته شده است."
          >
            <div className="divide-y divide-border border-y border-border">
              {PROMPTS.map((p, i) => (
                <details key={p.id} open={i === 0} className="py-4">
                  <summary className="cursor-pointer">
                    <span className="font-semibold">{p.title}</span>
                    <span className="mr-5 block text-muted-foreground">{p.desc}</span>
                  </summary>
                  <div className="mt-4">
                    <CodeBlock language="text" label="پرامپت" code={p.text} wrap />
                  </div>
                </details>
              ))}
            </div>
            <p className="mt-4 text-muted-foreground">
              متن کامل مستندات برای دستیارها در{" "}
              <a href="/llms-full.txt" dir="ltr" className="font-mono text-sm text-primary underline underline-offset-4">
                /llms-full.txt
              </a>{" "}
              است.
            </p>
          </Section>

          <Section id="troubleshoot" title="عیب‌یابی" lead={`${fa(TROUBLES.length)} مشکل رایج و راه رفع آن‌ها.`}>
            <dl className="divide-y divide-border border-y border-border">
              {TROUBLES.map(([title, fix]) => (
                <div key={title} className="py-4">
                  <dt className="font-semibold">{title}</dt>
                  <dd className="mt-1 max-w-2xl text-muted-foreground">{fix}</dd>
                </div>
              ))}
            </dl>
          </Section>
        </div>
      </div>
    </div>
  )
}
