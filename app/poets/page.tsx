import type { Metadata } from "next"
import { PageHeader } from "@/components/page-header"
import { PoetIndex } from "@/components/poet-index"
import { fa } from "@/lib/persian"
import { listPoets } from "@/lib/poets"

export const metadata: Metadata = {
  title: "شاعران",
  description: "فهرست شاعران کلاسیک و معاصر فارسی با تعداد آثار هر یک در مجموعه.",
  alternates: { canonical: "/poets" },
}

export default function PoetsPage() {
  const { poets, aphorisms, works } = listPoets()
  return (
    <div className="bg-background">
      <PageHeader
        title="شاعران"
        metre="UU-- UU-- UU-- UU-"
        lead={`${fa(works)} اثر در مجموعه است: شعرهای ${fa(poets.length)} شاعر و ${fa(aphorisms)} سخن کوتاه از بزرگان.`}
      />
      <PoetIndex poets={poets} aphorisms={aphorisms} />
    </div>
  )
}
