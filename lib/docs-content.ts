// مرجع اندپوینت‌ها. صفحه مستندات و فرمان‌پالت هر دو از همین فهرست ساخته می‌شوند.

export interface EndpointParam {
  name: string
  desc: string
  /** مقدار پیش‌فرض یا مقدارهای مجاز */
  value?: string
  required?: boolean
}

export interface Endpoint {
  id: string
  title: string
  titleEn: string
  paths: string[]
  desc: string
  params?: EndpointParam[]
  /** مسیر نمونه که در صفحه قابل اجراست */
  sample: string
  note?: string
  keywords: string[]
}

const LIMIT: EndpointParam = { name: "limit", value: "10", desc: "تعداد نتیجه در هر صفحه، حداکثر ۱۰۰" }
const PAGE: EndpointParam = { name: "page", value: "1", desc: "شماره صفحه" }
const RANDOM: EndpointParam = { name: "random", value: "false", desc: "انتخاب تصادفی به جای ترتیب ثابت" }
const LINES: EndpointParam = {
  name: "lines",
  value: "auto",
  desc: "شیوه شکستن سطرها: auto برای سطربندی کامل، separators فقط نشانه‌های منبع، raw متن خام",
}

export const API_ENDPOINTS: Endpoint[] = [
  {
    id: "quotes",
    title: "شعر و سخن",
    titleEn: "Quotes",
    paths: ["/api/quotes", "/api/quotes/{poet}", "/api/quotes/category/{category}"],
    desc: "گزیده شعرها همراه ترجمه انگلیسی، با فیلتر شاعر یا دسته‌بندی.",
    params: [
      { name: "poet", desc: "نام شاعر، فارسی یا انگلیسی" },
      { name: "category", desc: "نام دسته‌بندی، مانند عشق یا عرفان" },
      LIMIT,
      PAGE,
      RANDOM,
      LINES,
    ],
    sample: "/api/quotes?random=true&limit=1",
    keywords: ["quote", "شعر", "random", "تصادفی", "poet", "category", "دسته"],
  },
  {
    id: "hafez",
    title: "دیوان حافظ",
    titleEn: "Hafez ghazals",
    paths: ["/api/quotes/hafez"],
    desc: "۴۹۷ غزل حافظ به صورت بیت‌های دو مصراعی در فیلد verses.",
    params: [
      { name: "id", desc: "شماره غزل در مجموعه" },
      { name: "q", desc: "جستجو در متن غزل‌ها" },
      LIMIT,
      PAGE,
      RANDOM,
    ],
    sample: "/api/quotes/hafez?id=296",
    keywords: ["hafez", "حافظ", "ghazal", "غزل", "فال", "دیوان"],
  },
  {
    id: "shereno",
    title: "شعر نو",
    titleEn: "Modern poetry",
    paths: ["/api/quotes/shereno"],
    desc: "۴٬۴۰۰ شعر از نیما یوشیج، سهراب سپهری و دیگر شاعران معاصر.",
    params: [
      { name: "poet", desc: "نام شاعر" },
      { name: "title", desc: "جستجو در عنوان شعر" },
      LIMIT,
      PAGE,
      RANDOM,
      LINES,
    ],
    sample: "/api/quotes/shereno?random=true&limit=1",
    note: "برای بسیاری از این شعرها منبع شکست سطر ندارد و سطرها تقریبی بازسازی شده‌اند. فیلد line_origin می‌گوید سطربندی هر متن از کجا آمده است.",
    keywords: ["shereno", "شعر نو", "nima", "نیما", "سهراب", "modern", "معاصر"],
  },
  {
    id: "non-poetry",
    title: "سخنان بزرگان",
    titleEn: "Non-poetry quotes",
    paths: ["/api/quotes/non-poetry"],
    desc: "۹٬۴۶۴ سخن کوتاه به فارسی همراه نام گوینده.",
    params: [{ name: "author", desc: "نام گوینده" }, LIMIT, PAGE, RANDOM],
    sample: "/api/quotes/non-poetry?random=true&limit=1",
    keywords: ["سخنان", "author", "گوینده", "non-poetry", "نقل قول"],
  },
  {
    id: "search",
    title: "جستجو",
    titleEn: "Search",
    paths: ["/api/quotes/search"],
    desc: "جستجو در شعرها و سخنان. واژه‌های چندگانه با هم جستجو می‌شوند و غلط‌های کوچک نوشتاری پذیرفته می‌شود.",
    params: [{ name: "q", desc: "واژه یا عبارت", required: true }, LIMIT, PAGE, LINES],
    sample: "/api/quotes/search?q=عشق&limit=3",
    keywords: ["search", "جستجو", "query", "find"],
  },
  {
    id: "poets",
    title: "شاعران و گویندگان",
    titleEn: "Poets",
    paths: ["/api/poets"],
    desc: "نام فارسی و انگلیسی، سال تولد و درگذشت، زندگی‌نامه کوتاه و تعداد اثر.",
    sample: "/api/poets",
    keywords: ["poets", "شاعر", "list", "فهرست"],
  },
  {
    id: "categories",
    title: "دسته‌بندی‌ها",
    titleEn: "Categories",
    paths: ["/api/categories"],
    desc: "دسته‌بندی‌های موضوعی گزیده شعرها و تعداد شعر هرکدام.",
    sample: "/api/categories",
    keywords: ["categories", "دسته", "topic", "موضوع"],
  },
  {
    id: "stats",
    title: "آمار و سلامت",
    titleEn: "Stats and health",
    paths: ["/api/stats", "/api/health", "/api/engine/stats"],
    desc: "تعداد داده‌ها، وضعیت سرویس و آمار موتور. این پاسخ‌ها کش نمی‌شوند.",
    sample: "/api/health",
    keywords: ["stats", "آمار", "health", "سلامت", "metrics", "engine"],
  },
  {
    id: "embed",
    title: "ویجت",
    titleEn: "Embed widget",
    paths: ["/api/embed"],
    desc: "یک صفحه HTML کوچک برای iframe. همه تنظیم‌ها را در صفحه ویجت با پیش‌نمایش می‌بینید.",
    params: [
      { name: "theme", value: "default", desc: "default، elegant، minimal، classic یا modern" },
      { name: "size", value: "medium", desc: "small، medium یا large" },
      { name: "poet", desc: "فقط شعرهای یک شاعر" },
      { name: "category", desc: "فقط شعرهای یک دسته" },
      { name: "english", value: "false", desc: "نمایش ترجمه انگلیسی" },
      { name: "source", value: "true", desc: "نمایش نام منبع" },
      { name: "auto_refresh", value: "false", desc: "عوض شدن خودکار شعر" },
      { name: "refresh_interval", value: "30000", desc: "فاصله تعویض به میلی‌ثانیه، از ۱۰ ثانیه تا ۱ ساعت" },
    ],
    sample: "/api/embed?theme=classic&poet=hafez",
    keywords: ["embed", "widget", "ویجت", "iframe"],
  },
]

export const V1_ENDPOINTS: Endpoint[] = [
  {
    id: "v1-works",
    title: "فهرست آثار",
    titleEn: "Works",
    paths: ["/v1/works", "/v1/works/random"],
    desc: "۶٬۹۹۶ اثر با بندهای جداشده، قالب، وزن و شیوه سطربندی. صفحه بعد را با next_cursor یا هدر Link بگیرید.",
    params: [
      { name: "poet", desc: "شناسه شاعر، مانند hafez" },
      { name: "collection", desc: "شناسه مجموعه" },
      { name: "form", desc: "قالب، مانند ghazal یا nimaee" },
      { name: "meter", desc: "نام وزن، از فهرست /v1/meters" },
      { name: "tag", desc: "برچسب" },
      { name: "rights", desc: "وضعیت حقوقی اثر" },
      { name: "limit", value: "20", desc: "تعداد نتیجه، حداکثر ۱۰۰" },
      { name: "cursor", desc: "نشانگر صفحه بعد" },
    ],
    sample: "/v1/works?poet=hafez&limit=1",
    keywords: ["works", "اثر", "cursor", "v1", "form", "قالب", "وزن"],
  },
  {
    id: "v1-work",
    title: "یک اثر",
    titleEn: "Single work",
    paths: ["/v1/works/{id}"],
    desc: "متن کامل یک اثر با شناسه آن.",
    params: [
      { name: "view", value: "full", desc: "full، excerpt، lines یا text" },
      { name: "format", value: "json", desc: "json یا txt" },
    ],
    sample: "/v1/works/hafez.ghazaliat.296?view=lines",
    keywords: ["work", "id", "permalink", "متن"],
  },
  {
    id: "v1-fal",
    title: "فال و شعر روز",
    titleEn: "Fal and daily poem",
    paths: ["/v1/fal", "/v1/daily"],
    desc: "فال یک غزل تصادفی از حافظ می‌دهد. شعر روز تا پایان روز به وقت تهران ثابت می‌ماند.",
    sample: "/v1/fal",
    keywords: ["fal", "فال", "daily", "روز", "حافظ"],
  },
  {
    id: "v1-search",
    title: "جستجو و پیشنهاد",
    titleEn: "Search and suggest",
    paths: ["/v1/search", "/v1/suggest"],
    desc: "جستجو امتیاز هر نتیجه و بخش پیداشده را برمی‌گرداند. پیشنهاد برای کامل کردن متن هنگام نوشتن است.",
    params: [{ name: "q", desc: "واژه یا عبارت", required: true }],
    sample: "/v1/search?q=زلف&limit=2",
    keywords: ["search", "suggest", "جستجو", "پیشنهاد"],
  },
  {
    id: "v1-rhymes",
    title: "مصراع‌های هم‌پایان",
    titleEn: "Rhymes",
    paths: ["/v1/rhymes"],
    desc: "مصراع‌هایی که با یک واژه تمام می‌شوند، حداکثر ۵۰ مورد.",
    params: [{ name: "word", desc: "واژه پایانی", required: true }],
    sample: "/v1/rhymes?word=دوست",
    keywords: ["rhyme", "قافیه", "ردیف"],
  },
  {
    id: "v1-lists",
    title: "فهرست‌ها",
    titleEn: "Poets, collections, taxonomies",
    paths: [
      "/v1/poets",
      "/v1/poets/{slug}",
      "/v1/collections",
      "/v1/collections/{id}",
      "/v1/forms",
      "/v1/meters",
      "/v1/tags",
      "/v1/meta",
      "/v1/health",
    ],
    desc: "شاعران، مجموعه‌ها، قالب‌ها، وزن‌ها، برچسب‌ها و شمار کل داده.",
    sample: "/v1/poets/hafez",
    keywords: ["poets", "collections", "forms", "meters", "tags", "meta", "وزن", "قالب"],
  },
]

export interface Prompt {
  id: string
  title: string
  desc: string
  text: string
}

const CONTEXT =
  "Base URL: https://pq.adicon.ir. No API key. Text is Persian (RTL, UTF-8). Reference: https://pq.adicon.ir/llms-full.txt. Limits: 120 requests per minute on /api and 100 on /v1; on HTTP 429 wait for Retry-After."

export const PROMPTS: Prompt[] = [
  {
    id: "daily",
    title: "نمایش شعر روز در سایت",
    desc: "یک بخش شعر روز با کش سمت سرور و حالت خطا.",
    text: `Add a "poem of the day" section to this site using GET /v1/daily.
${CONTEXT}
The response is { kind, poem } and poem.stanzas is an array of stanzas, each an array of lines.
Fetch on the server, cache the result for one hour, and link to https://pq.adicon.ir/p/{poem.id}.
Render the lines right-to-left, show poem.poet_name, and handle a failed request without breaking the page.`,
  },
  {
    id: "search",
    title: "جستجوی شعر",
    desc: "فرم جستجو با تأخیر ورودی و حالت بدون نتیجه.",
    text: `Build a Persian poetry search using GET /api/quotes/search?q={text}&limit=20&page={n}.
${CONTEXT}
The response is { success, data, count, total, page, limit }. Each item has id, kind, text_persian, and poet or author.
Debounce input by 300 ms, cancel stale requests, keep the query in the URL, and add loading, empty and error states.`,
  },
  {
    id: "bot",
    title: "ربات فال حافظ",
    desc: "دستور فال برای ربات پیام‌رسان.",
    text: `Add a /fal command to this bot using GET /v1/fal.
${CONTEXT}
The response is { kind, poem, permalink }. Send poem.title, then each couplet of poem.stanzas with its two hemistichs on separate lines.
Do not cache this response. Split messages that exceed the platform length limit, and retry once on a network error.`,
  },
  {
    id: "endpoint",
    title: "افزودن مسیر به همین مخزن",
    desc: "یک مسیر تازه روی موتور تیغ همراه آزمون.",
    text: `In the Persian-Quote-API repository, read AGENTS.md, lib/engine/routes.ts and lib/data/store.ts first.
Add GET /api/quotes/tag/[tag]: register it with the local reg() helper in lib/engine/routes.ts, put the filter in lib/data/store.ts, and support limit, page and random like the other routes.
Create the matching app/api route file with createNextHandler(engine). Add tests in tests/engine.test.ts and an entry in lib/changelog.ts. Run bun test and bun run typecheck.`,
  },
]
