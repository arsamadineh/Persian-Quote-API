// لایه مسیر /docs، تنها برای صدور metadata سئو.

import type { Metadata } from "next"

const SITE_URL = "https://pq.adicon.ir"
const PAGE_URL = `${SITE_URL}/docs`

const TITLE = "مستندات API شعر فارسی"
const DESCRIPTION =
  "مرجع اندپوینت‌های /api و /v1 با نمونه قابل اجرا: شعر تصادفی، دیوان حافظ، شعر نو، جستجو، فال و ویجت. بدون ثبت‌نام و کلید."

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/docs" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PAGE_URL, type: "article", images: ["/og-image.png"] },
  twitter: { title: TITLE, description: DESCRIPTION, images: ["/og-image.png"] },
}

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "TechArticle",
      "@id": `${PAGE_URL}#article`,
      headline: TITLE,
      description: DESCRIPTION,
      inLanguage: "fa-IR",
      author: { "@id": `${SITE_URL}#organization` },
      publisher: { "@id": `${SITE_URL}#organization` },
      datePublished: "2024-03-22",
      dateModified: "2026-12-20",
      mainEntityOfPage: { "@type": "WebPage", "@id": PAGE_URL },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "خانه", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "مستندات", item: PAGE_URL },
      ],
    },
  ],
}

export default function DocsLayout({ children }: { children: React.ReactNode }) {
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
