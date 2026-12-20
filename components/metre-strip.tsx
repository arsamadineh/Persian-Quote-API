import { cn } from "@/lib/utils"

// طول هر میله با کمّیت هجا متناسب است: هجای بلند دو برابر هجای کوتاه.
export type SyllableWeight = "short" | "long" | "final"

const WEIGHT_STYLE: Record<SyllableWeight, { bar: string; label: string }> = {
  short: { bar: "bg-syl-short", label: "کوتاه" },
  long: { bar: "bg-syl-long", label: "بلند" },
  final: { bar: "bg-syl-final", label: "پایانی" },
}

const grow = (weight: SyllableWeight) => (weight === "short" ? 1 : 2)

export function SyllableStrip({
  syllables,
  className,
}: {
  syllables: ReadonlyArray<{ text: string; weight: string }>
  className?: string
}) {
  return (
    <ol className={cn("flex w-full gap-0.5 sm:gap-1", className)} dir="rtl">
      {syllables.map((syl, i) => {
        const weight: SyllableWeight =
          i === syllables.length - 1 ? "final" : syl.weight === "S" ? "short" : "long"
        return (
          <li
            key={i}
            title={`${syl.text} · ${WEIGHT_STYLE[weight].label}`}
            style={{ flex: `${grow(weight)} 1 0%` }}
            className={cn(
              "flex h-9 min-w-0 items-center justify-center rounded-sm text-[11px] font-semibold text-syl-ink sm:h-11 sm:text-base",
              WEIGHT_STYLE[weight].bar,
            )}
          >
            {syl.text}
            <span className="sr-only"> ({WEIGHT_STYLE[weight].label})</span>
          </li>
        )
      })}
    </ol>
  )
}

export function PatternStrip({ pattern, className }: { pattern: string; className?: string }) {
  return (
    <span className={cn("flex w-full gap-1.5", className)} dir="rtl" aria-hidden="true">
      {pattern.split(" ").map((foot, i) => {
        const units = [...foot].map((c) => (c === "U" ? 1 : 2))
        return (
          <span
            key={i}
            className="flex min-w-0 gap-0.5"
            style={{ flex: `${units.reduce((a, b) => a + b, 0)} 1 0%` }}
          >
            {units.map((unit, j) => (
              <span
                key={j}
                style={{ flex: `${unit} 1 0%` }}
                className={cn("h-2.5 min-w-0 rounded-[2px]", unit === 1 ? "bg-syl-short" : "bg-syl-long")}
              />
            ))}
          </span>
        )
      })}
    </span>
  )
}

export function WeightLegend({ className }: { className?: string }) {
  return (
    <ul className={cn("flex items-center gap-4 text-xs", className)}>
      {(Object.keys(WEIGHT_STYLE) as SyllableWeight[]).map((w) => (
        <li key={w} className="flex items-center gap-1.5">
          <span className={cn("h-2.5 rounded-[2px]", w === "short" ? "w-2.5" : "w-5", WEIGHT_STYLE[w].bar)} />
          هجای {WEIGHT_STYLE[w].label}
        </li>
      ))}
    </ul>
  )
}
