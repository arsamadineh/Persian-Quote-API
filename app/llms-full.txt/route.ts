// llms-full.txt - نسخه کامل‌تر فایل llms.txt برای خزنده‌های هوش مصنوعی.
// شامل نمونه کد، ساختار پاسخ، و توضیحات تفصیلی هر اندپوینت.

import { ENGINE_VERSION } from "@/lib/engine/version"
import sampleQuotes from "@/lib/data/poetry-quotes.json"
import hafez from "@/lib/data/hafez.json"
import shereno from "@/lib/data/shereno.json"
import nonPoetry from "@/lib/data/non-poetry-quotes.json"

export const dynamic = "force-static"
export const revalidate = 3600

const SITE_URL = "https://pq.adicon.ir"

export async function GET() {
  const sample = (sampleQuotes as any[]).slice(0, 3)

  const body = `# API اشعار فارسی، نسخه کامل برای مدل‌ها

> این فایل حاوی تمام اطلاعات فنی، نمونه‌ها، و ساختار پاسخ‌های API اشعار فارسی است. برای آشنایی سریع، فایل llms.txt را مطالعه کنید.

## فهرست

- [معماری کلی](#معماری-کلی)
- [نمونه درخواست‌ها](#نمونه-درخواست‌ها)
- [ساختار پاسخ‌ها](#ساختار-پاسخ‌ها)
- [موتور تیغ](#موتور-تیغ)
- [نمونه اشعار](#نمونه-اشعار)
- [نمونه داده‌ها](#نمونه-داده‌ها)

## معماری کلی

پروژه شامل سه لایه اصلی است:

1. لایه داده: فایل‌های JSON شامل اشعار کلاسیک، دیوان حافظ، شعر نو، و سخنان بزرگان. فایل‌ها در پوشه lib/data/ قرار دارند و در زمان ساخت خوانده می‌شوند.

2. لایه API: اندپوینت‌های Next.js App Router که در app/api/ تعریف شده‌اند. هر اندپوینت داده‌ها را از لایه اول می‌خواند، فیلتر و محدودسازی اعمال می‌کند، و پاسخ JSON برمی‌گرداند.

3. لایه موتور تیغ: بسته متن‌باز tigh نسخه ${ENGINE_VERSION} که مسیریابی، کش پاسخ، محدودساز نرخ، مدار شکن و متریک را انجام می‌دهد.

## نمونه درخواست‌ها

### دریافت شعر تصادفی

\`\`\`
GET ${SITE_URL}/api/quotes?random=true&limit=1
\`\`\`

### دریافت فال حافظ

\`\`\`
GET ${SITE_URL}/api/quotes/hafez?random=true&limit=1
\`\`\`

### جستجو

\`\`\`
GET ${SITE_URL}/api/quotes/search?q=عشق&limit=5
\`\`\`

### با curl

\`\`\`bash
curl "${SITE_URL}/api/quotes?random=true&limit=1"
curl "${SITE_URL}/api/quotes/hafez?random=true&limit=1"
curl "${SITE_URL}/api/quotes/search?q=%D8%B9%D8%B4%D9%82&limit=5"
\`\`\`

### با جاوااسکریپت

\`\`\`javascript
const res = await fetch("${SITE_URL}/api/quotes?random=true&limit=1")
const { data } = await res.json()
console.log(data[0].text_persian)
\`\`\`

### با پایتون

\`\`\`python
import requests
r = requests.get("${SITE_URL}/api/quotes", params={"random": "true", "limit": 1})
print(r.json()["data"][0]["text_persian"])
\`\`\`

## ساختار پاسخ‌ها

تمام پاسخ‌ها JSON با ساختار یکپارچه:

\`\`\`json
{
  "success": true,
  "data": [ /* آرایه‌ای از اشعار یا نتایج */ ],
  "count": 1,
  "meta": {
    "limit": 1,
    "random": true
  }
}
\`\`\`

### ساختار هر شعر

\`\`\`json
{
  "id": 1,
  "text_persian": "سطر اول\\nسطر دوم",
  "text_english": "English translation",
  "poet": "نام شاعر به فارسی",
  "poet_english": "Poet name in English",
  "source": "نام منبع",
  "category": "دسته‌بندی موضوعی",
  "tags": ["تگ۱", "تگ۲"]
}
\`\`\`

متن شعر سطر‌بندی‌شده است و سطرها با نویسهٔ خط جدید از هم جدا شده‌اند. در شعر نو، فیلد line_origin منبع سطرها را اعلام می‌کند: separators نشانه‌های موجود در منبع، reconstructed سطرهای بازسازی‌شده، flat متن تک‌سطری و raw متن خام. پارامتر lines در اندپوینت‌های نقل‌قول مقدار auto، separators یا raw می‌پذیرد.

### ساختار غزل حافظ

\`\`\`json
{
  "id": 1,
  "verses": [
    ["مصرع اول بیت اول", "مصرع دوم بیت اول"],
    ["مصرع اول بیت دوم", "مصرع دوم بیت دوم"]
  ],
  "poet": "حافظ شیرازی",
  "source": "دیوان حافظ"
}
\`\`\`

## موتور تیغ

### ماژول‌ها

- TighRadixRouter: مسیریاب درختی فشرده. پارامتر پویا با [name] یا :name و wildcard با *.
- PrebuiltCache: کش پاسخ‌های سریال‌شده با سیاست S3-FIFO، ادغام درخواست‌های هم‌زمان، SWR و برچسب.
- TighGcraRateLimiter: محدودساز نرخ GCRA با هدرهای RateLimit، RateLimit-Policy و Retry-After.
- TighCircuitBreaker: سه حالت closed، open و half-open.
- TighMetrics و DDSketch: صدک‌های تأخیر با حافظه محدود و خروجی Prometheus.
- tigh/adapters: اداپتور Next.js، Bun، Node.js و Cloudflare Workers.

### نصب

\`\`\`bash
bun add https://github.com/arsamadineh/tigh/releases/download/v${ENGINE_VERSION}/tigh-${ENGINE_VERSION}.tgz
\`\`\`

### استفاده

\`\`\`typescript
import { TighEngine, jsonBody } from "tigh"
import { createNextHandler } from "tigh/adapters/next"

const engine = new TighEngine({
  cache: { maxSize: 5000, defaultTTL: 30000 },
  rateLimit: { maxRequests: 120, windowMs: 60000 },
  circuitBreaker: { failureThreshold: 5, recoveryTimeout: 30000 },
})

engine.get("/api/greeting", async () => jsonBody({ message: "سلام" }), { cache: { ttl: 60000 } })

export const GET = createNextHandler(engine)
\`\`\`

سقف درخواست در این سرویس: /api برای هر نشانی اینترنتی ۱۲۰ و /v1 برابر ۱۰۰ درخواست در دقیقه.

## نمونه اشعار

${sample
  .map(
    (q, i) => `### ${i + 1}. ${q.poet}

فارسی: ${q.text_persian}

انگلیسی: ${q.text_english || "(ترجمه موجود نیست)"}

منبع: ${q.source || "(نامشخص)"} · دسته: ${q.category || "(نامشخص)"}
`,
  )
  .join("\n")}

## آمار پایگاه داده

- اشعار کلاسیک: ${(sampleQuotes as any[]).length} مورد
- غزلیات حافظ: ${(hafez as any[]).length} غزل
- شعر نو معاصر: ${(shereno as any[]).length}+ اثر
- سخنان بزرگان: ${(nonPoetry as any[]).length}+ مورد
- تعداد شاعران: ${new Set((sampleQuotes as any[]).map((q) => q.poet)).size}

## پشتیبانی و ارتباط

- مخزن گیت‌هاب: https://github.com/arsamadineh/Persian-Quote-API
- توسعه‌دهنده: آرسام آدینه
- مجوز کد: MIT
- مجوز محتوا: مالکیت عمومی
`

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  })
}
