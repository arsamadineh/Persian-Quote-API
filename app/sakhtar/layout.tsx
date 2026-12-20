// لایه مسیر /sakhtar، معرفی موتور تیغ.

import type { Metadata } from "next"
import { ENGINE_VERSION } from "@/lib/engine/version"

const SITE_URL = "https://pq.adicon.ir"
const PAGE_URL = `${SITE_URL}/sakhtar`

export const metadata: Metadata = {
  title: "موتور تیغ",
  description:
    "تیغ موتور API متن‌باز با TypeScript است: مسیریاب درختی، کش S3-FIFO، محدودساز نرخ GCRA، مدار شکن و متریک، با وضعیت زنده همین سرویس.",
  alternates: { canonical: "/sakhtar" },
  openGraph: {
    title: "موتور تیغ",
    description: "موتور API متن‌بازی که درخواست‌های این سرویس را پردازش می‌کند.",
    url: PAGE_URL,
    type: "article",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "API اشعار فارسی" }],
  },
}

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareSourceCode",
      "@id": `${PAGE_URL}#tigh`,
      name: "Tigh Engine",
      alternateName: "موتور تیغ",
      description:
        "موتور API متن‌باز با TypeScript: مسیریاب درختی فشرده، کش پاسخ S3-FIFO، محدودساز نرخ GCRA، مدار شکن، متریک DDSketch و اداپتور چند محیط اجرا.",
      url: PAGE_URL,
      downloadUrl: "https://github.com/arsamadineh/tigh/releases",
      codeRepository: "https://github.com/arsamadineh/tigh",
      programmingLanguage: {
        "@type": "ComputerLanguage",
        name: "TypeScript",
        alternateName: "ts",
      },
      runtimePlatform: ["Node.js", "Bun", "Deno"],
      targetProduct: {
        "@type": "SoftwareApplication",
        name: "Next.js",
        applicationCategory: "WebFramework",
      },
      license: "https://opensource.org/licenses/MIT",
      creator: { "@id": `${SITE_URL}#organization` },
      dateCreated: "2026-07-04",
      dateModified: "2026-12-20",
      version: ENGINE_VERSION,
      keywords:
        "radix router, S3-FIFO cache, GCRA rate limiter, circuit breaker, metrics, middleware, zero dependencies, TypeScript, API engine, Persian",
      isAccessibleForFree: true,
    },
    {
      "@type": "TechArticle",
      "@id": `${PAGE_URL}#article`,
      headline: "موتور تیغ: معماری و ماژول‌ها",
      description: "بخش‌های موتور تیغ، مسیر یک درخواست و وضعیت زنده سرویس.",
      inLanguage: "fa-IR",
      author: { "@id": `${SITE_URL}#organization` },
      publisher: { "@id": `${SITE_URL}#organization` },
      mainEntityOfPage: { "@type": "WebPage", "@id": PAGE_URL },
      articleSection: "Engine Architecture",
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "خانه", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "موتور تیغ", item: PAGE_URL },
      ],
    },
  ],
}

export default function SakhtarLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {children}
    </>
  )
}
