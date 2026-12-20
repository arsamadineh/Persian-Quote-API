import { type NextRequest, NextResponse } from "next/server"
import { dataset, getQuotesForPoet, presentQuote, type NormalizedQuote } from "@/lib/data/store"
import { formatVerse } from "@/lib/utils"
import { pickExcerpt } from "@persian-quote/poem"
import { loadCanonicalStore } from "@persian-quote/core/storage"

export const dynamic = "force-dynamic"

// کوتاه کردن متن شعر در مرز سطر و کلمه (بدون برش وسط کلمه)
function trimPoem(text: string, maxLines: number, maxChars: number): string {
  const lines = text.split("\n").filter((line) => line.trim().length > 0);
  if (lines.length <= maxLines && text.length <= maxChars) return text;

  const kept: string[] = [];
  let used = 0;
  for (const line of lines) {
    if (kept.length >= maxLines || used + line.length > maxChars) break;
    kept.push(line);
    used += line.length + 1;
  }
  return kept.join("\n") + "…";
}

function esc(s: unknown): string {
  return String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// مقدار ناشناخته به گزینهٔ نخست برمی‌گردد.
function own(options: Record<string, string>, key: string): string {
  return Object.hasOwn(options, key) ? options[key] : (Object.values(options)[0] ?? "")
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)

  // Widget configuration
  const theme = searchParams.get("theme") || "default"
  const size = searchParams.get("size") || "medium"
  const poet = searchParams.get("poet")
  const category = searchParams.get("category")
  const showEnglish = searchParams.get("english") === "true"
  const showSource = searchParams.get("source") !== "false"
  const showCategory = searchParams.get("category_badge") !== "false"
  const autoRefresh = searchParams.get("auto_refresh") === "true"
  // مقدار نامعتبر یا خیلی کوچک صفحه را پیوسته بارگذاری می‌کرد.
  const refreshInterval = Math.min(3_600_000, Math.max(10_000, Number.parseInt(searchParams.get("refresh_interval") || "", 10) || 30_000))

  // Gather quotes from the canonical store (includes all integrated corpora)
  let allQuotes: any[] = [];
  try {
    const store = loadCanonicalStore();
    let works = Array.from(store.works.values());
    if (poet) {
      const pNorm = poet.trim().toLowerCase();
      works = works.filter((w: any) =>
        w.poet_id?.toLowerCase() === pNorm ||
        w.poet_name === poet ||
        (w.poet_name && w.poet_name.includes(poet)) ||
        (w.poet_english && w.poet_english.toLowerCase() === pNorm)
      );
    }
    if (category) works = works.filter((w: any) => (w.tags || []).includes(category));
    allQuotes = works.map((w: any) => ({
      id: w.id,
      kind: "poetry",
      text_persian: (w.stanzas || []).flat().join("\n"),
      stanzas: w.stanzas,
      poet: w.poet_name,
      poet_english: undefined,
      source: w.collection_title,
      category: (w.tags || [])[0],
      text_english: undefined,
    }));
  } catch {
    // fallback to legacy store below
  }

  if (allQuotes.length === 0) {
    if (poet) allQuotes = getQuotesForPoet(poet);
    else if (category) allQuotes = dataset.poetry.filter((q: any) => q.category === category);
    else allQuotes = dataset.poetry;
  }

  if (allQuotes.length === 0) {
    return new NextResponse(
      JSON.stringify({ error: "شاعر یا دسته‌بندی مورد نظر یافت نشد" }),
      { status: 404, headers: { "Content-Type": "application/json; charset=utf-8", "Access-Control-Allow-Origin": "*" } }
    )
  }

  const seedParam = searchParams.get("seed")
  const seed = seedParam ? Number(seedParam) : Math.floor(Math.random() * 1e9)
  const rng = (() => {
    let s = seed >>> 0 || 1;
    return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 0x100000000; };
  })();

  const raw = allQuotes[Math.floor(rng() * allQuotes.length)]

  const sizeCap = size === "small" ? 25 : size === "large" ? 70 : 45
  const maxWords = Math.min(sizeCap, Number(searchParams.get("max_words") || sizeCap))

  const stanzas = Array.isArray(raw.stanzas) ? raw.stanzas : [String(raw.text_persian).split("\n")]
  const ex = pickExcerpt(stanzas, {
    maxWords,
    targetWords: Math.max(8, Math.floor(maxWords * 0.6)),
    minWords: Math.max(4, Math.floor(maxWords * 0.3)),
    topK: 3,
    rng,
  })
  const displayText = ex.lines.join("\n") + (ex.cutEnd ? "\n…" : "")

  const quote = {
    text_persian: displayText,
    text_english: raw.text_english,
    poet: raw.poet,
    poet_english: raw.poet_english,
    source: raw.source,
    category: raw.category,
  }

  // هر قالب فقط رنگ‌ها را عوض می‌کند؛ چیدمان یکسان است.
  const themes: Record<string, string> = {
    default: "--bg:#ffffff;--fg:#1c1917;--soft:#78716c;--line:#e7e5e4;--accent:#b45309;--edge:1px solid #e7e5e4",
    classic: "--bg:#fdf6e3;--fg:#44291a;--soft:#7c5f45;--line:#e6d5b0;--accent:#92400e;--edge:1px solid #e6d5b0",
    elegant: "--bg:#1c1917;--fg:#fafaf9;--soft:#d6d3d1;--line:#44403c;--accent:#f59e0b;--edge:0",
    minimal: "--bg:transparent;--fg:#1c1917;--soft:#78716c;--line:#e7e5e4;--accent:#b45309;--edge:0",
    modern: "--bg:#f59e0b;--fg:#1c1917;--soft:#44291a;--line:#d97706;--accent:#1c1917;--edge:0",
  }
  const sizes: Record<string, string> = {
    small: "--w:320px;--pad:20px;--verse:17px",
    medium: "--w:420px;--pad:28px;--verse:20px",
    large: "--w:540px;--pad:40px;--verse:25px",
  }

  // نام کلاس‌ها بخشی از قرارداد عمومی ویجت‌اند و نباید عوض شوند.
  // نشانی سایت میزبان پشت پروکسی ممکن است داخلی باشد؛ پیوند همیشه به دامنهٔ اصلی می‌رود.
  const html = `<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex">
  <title>شعر فارسی</title>
  <style>
    @font-face { font-family: Vazirmatn; font-weight: 400; font-display: swap; src: url(/fonts/Vazirmatn-Regular.ttf) format("truetype"); }
    @font-face { font-family: Vazirmatn; font-weight: 600; font-display: swap; src: url(/fonts/Vazirmatn-SemiBold.ttf) format("truetype"); }
    @font-face { font-family: Naskh; font-weight: 400; font-display: swap; src: url(/fonts/NotoNaskhArabic-Regular.ttf) format("truetype"); }
    html { ${own(themes, theme)};${own(sizes, size)} }
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { background: transparent; font: 400 14px/1.8 Vazirmatn, Tahoma, sans-serif; display: grid; place-items: start center; }
    figure { width: 100%; max-width: var(--w); padding: var(--pad); background: var(--bg); color: var(--fg); border: var(--edge); border-radius: 8px; }
    blockquote { font: 400 var(--verse)/2.1 Naskh, Vazirmatn, serif; white-space: pre-line; text-wrap: balance; }
    figcaption { margin-top: 16px; padding-top: 12px; border-top: 1px solid var(--line); display: flex; flex-wrap: wrap; align-items: baseline; gap: 2px 14px; color: var(--soft); font-size: 13px; }
    figcaption b { color: var(--accent); font-weight: 600; font-size: 14px; }
    .english { margin-top: 10px; color: var(--soft); direction: ltr; text-align: left; }
    footer { margin-top: 14px; display: flex; align-items: center; justify-content: space-between; gap: 12px; font-size: 12px; }
    footer a { color: var(--soft); text-decoration: none; }
    footer a:hover { text-decoration: underline; }
    button { min-height: 36px; padding: 0 12px; border: 1px solid var(--line); border-radius: 6px; background: none; color: var(--fg); font: inherit; font-size: 13px; cursor: pointer; }
    button:hover { border-color: var(--accent); }
    a:focus-visible, button:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
  </style>
</head>
<body>
  <figure class="persian-quote-widget" id="persian-quote-widget">
    <blockquote class="quote-text">${formatVerse(esc(quote.text_persian))}</blockquote>
    ${showEnglish && quote.text_english ? `<p class="english quote-english">${esc(quote.text_english)}</p>` : ""}
    <figcaption class="quote-attribution">
      <b class="quote-poet">${esc(quote.poet)}</b>
      ${showSource && quote.source ? `<span class="quote-badge">${esc(quote.source)}</span>` : ""}
      ${showCategory && quote.category && !quote.poet?.includes(quote.category) ? `<span class="quote-badge">${esc(quote.category)}</span>` : ""}
    </figcaption>
    <footer>
      <a href="https://pq.adicon.ir" target="_blank" rel="noopener">API اشعار فارسی</a>
      ${autoRefresh ? "" : '<button type="button" class="refresh-btn" onclick="location.reload()">شعر دیگر</button>'}
    </footer>
  </figure>
  ${autoRefresh ? `<script>setTimeout(function () { location.reload() }, ${refreshInterval})</script>` : ""}
</body>
</html>`

  return new NextResponse(html, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET",
      "Access-Control-Allow-Headers": "Content-Type",
      "Content-Security-Policy": "frame-ancestors *",
    },
  })
}
