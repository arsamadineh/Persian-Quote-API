import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "جستجوی شعر",
  description: "جستجو در متن و عنوان شعرهای فارسی کلاسیک و معاصر.",
  alternates: { canonical: "/search" },
}

export default function SearchLayout({ children }: { children: React.ReactNode }) {
  return children
}
