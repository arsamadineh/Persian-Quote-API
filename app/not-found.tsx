import type { Metadata } from "next"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { PatternStrip } from "@/components/metre-strip"

export const metadata: Metadata = {
  title: "صفحه پیدا نشد",
  robots: { index: false, follow: true },
}

export default function NotFound() {
  return (
    <section className="on-field flex min-h-[calc(100vh-64px)] flex-col justify-center bg-field px-4 py-16 text-white">
      <div className="container mx-auto max-w-4xl">
        <blockquote
          className="grid gap-x-12 font-nastaliq text-2xl sm:text-3xl md:grid-cols-2"
          style={{ lineHeight: 2.6 }}
        >
          <p>در این شب سیاهم گم گشت راه مقصود</p>
          <p className="md:text-left">از گوشه‌ای برون آی ای کوکب هدایت</p>
        </blockquote>
        <p className="mt-2 text-sm text-field-muted">حافظ</p>
        <PatternStrip pattern="--U -U-- --U -U--" className="my-8" />
        <h1 className="font-kufi text-2xl font-bold leading-relaxed sm:text-3xl">این صفحه پیدا نشد</h1>
        <p className="mt-2 max-w-[60ch] text-field-muted">
          شاید نشانی اشتباه نوشته شده یا صفحه جابه‌جا شده باشد. می‌توانید شعر را جستجو کنید یا به صفحه اصلی برگردید.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button asChild className="h-11 bg-syl-long px-5 text-syl-ink hover:bg-white hover:shadow-none">
            <Link href="/search">جستجوی شعر</Link>
          </Button>
          <Button asChild variant="ghost" className="h-11 border border-white/50 px-5 text-white hover:bg-white/10 hover:text-white">
            <Link href="/">صفحه اصلی</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
