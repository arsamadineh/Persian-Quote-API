import type { Metadata } from "next"

const SITE_URL = "https://pq.adicon.ir"
const PAGE_URL = `${SITE_URL}/examples`

export const metadata: Metadata = {
  title: "نمونه کد و آزمایش زنده",
  description: "درخواست واقعی بفرستید، پاسخ JSON را ببینید و کد آماده React، Vue، JavaScript و Python را بردارید.",
  keywords: [
    "نمونه کد API فارسی",
    "Persian API code examples",
    "JavaScript fetch API",
    "Python requests example",
    "PHP cURL example",
    "API testing",
    "live API demo",
  ],
  alternates: {
    canonical: "/examples",
  },
  openGraph: {
    title: "نمونه کد برای API اشعار فارسی",
    description: "درخواست زنده و کد آماده در چهار زبان.",
    url: PAGE_URL,
    type: "website",
  },
  twitter: {
    title: "نمونه کد API اشعار فارسی",
    description: "درخواست زنده و کد آماده در چهار زبان.",
  },
}

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Course",
      "@id": `${PAGE_URL}#course`,
      name: "نمونه‌های کاربردی API اشعار فارسی",
      description: "نمونه کد تعاملی برای استفاده از API در پروژه‌های واقعی.",
      provider: { "@id": `${SITE_URL}#organization` },
      inLanguage: "fa-IR",
      educationalLevel: "Beginner",
      isAccessibleForFree: true,
      hasCourseInstance: {
        "@type": "CourseInstance",
        courseMode: "online",
        courseWorkload: "PT15M",
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "خانه", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "نمونه‌ها", item: PAGE_URL },
      ],
    },
  ],
}

export default function ExamplesLayout({ children }: { children: React.ReactNode }) {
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
