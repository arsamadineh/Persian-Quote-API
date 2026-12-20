import type { ReactNode } from "react"
import { PatternStrip } from "@/components/metre-strip"
import { cn } from "@/lib/utils"

// سربرگ تیرهٔ صفحه‌های داخلی. نوار پایین، الگوی هجایی یک وزن واقعی است.
export function PageHeader({
  title,
  lead,
  metre = "-U-- -U-- -U-- -U-",
  children,
  className,
}: {
  title: string
  lead?: ReactNode
  metre?: string
  children?: ReactNode
  className?: string
}) {
  return (
    <header className={cn("on-field bg-field pt-10 text-white md:pt-14", className)}>
      <div className="container mx-auto max-w-6xl px-4 pb-10 md:pb-12">
        <h1 className="font-kufi text-[1.75rem] font-bold leading-[1.7] sm:text-4xl sm:leading-[1.6]">{title}</h1>
        {lead && <p className="mt-3 max-w-2xl text-base text-field-muted">{lead}</p>}
        {children && <div className="mt-6">{children}</div>}
      </div>
      {metre && (
        <div className="container mx-auto max-w-6xl px-4">
          <PatternStrip pattern={metre} />
        </div>
      )}
    </header>
  )
}

export const sectionTitle =
  "font-kufi text-xl font-bold leading-relaxed text-foreground md:text-2xl md:leading-relaxed"
