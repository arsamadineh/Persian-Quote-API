"use client"

import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"

export interface TocItem {
  id: string
  label: string
  children?: TocItem[]
}

// فهرست صفحه. بخشی که خواننده در آن است پررنگ می‌شود.
export function Toc({ items }: { items: TocItem[] }) {
  const [active, setActive] = useState(items[0]?.id)

  useEffect(() => {
    const targets = items
      .flatMap((i) => [i, ...(i.children ?? [])])
      .map((i) => document.getElementById(i.id))
      .filter((el): el is HTMLElement => el !== null)
    const update = () => {
      const passed = targets.filter((el) => el.getBoundingClientRect().top < 140)
      setActive((passed.at(-1) ?? targets[0])?.id)
    }
    update()
    window.addEventListener("scroll", update, { passive: true })
    return () => window.removeEventListener("scroll", update)
  }, [items])

  const link = (item: TocItem, nested = false) => (
    <a
      href={`#${item.id}`}
      aria-current={active === item.id ? "location" : undefined}
      className={cn(
        "block py-1.5 hover:text-foreground",
        nested && "pr-4 text-sm",
        active === item.id ? "font-semibold text-foreground" : "text-muted-foreground",
      )}
    >
      {item.label}
    </a>
  )

  return (
    <ul>
      {items.map((item) => (
        <li key={item.id}>
          {link(item)}
          {item.children && (
            <ul>
              {item.children.map((c) => (
                <li key={c.id}>{link(c, true)}</li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ul>
  )
}

export function OpenCommandBar({ className }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new CustomEvent("command-bar:open"))}
      className={className}
    >
      جستجو در مستندات
      <kbd dir="ltr" className="hidden font-mono text-sm sm:inline">
        Ctrl K
      </kbd>
    </button>
  )
}
