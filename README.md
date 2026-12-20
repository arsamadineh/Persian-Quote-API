<p align="center">
  <a href="https://pq.adicon.ir">
    <img src="public/banner.png" alt="API اشعار فارسی" width="100%" />
  </a>
</p>

<div dir="rtl">

# API اشعار فارسی

شعر و سخن فارسی با یک درخواست HTTP. ثبت‌نام و کلید لازم نیست.

- ۶٬۹۹۶ اثر از ۴۴ شاعر، از جمله ۴۹۷ غزل حافظ
- ۹٬۴۶۴ سخن کوتاه همراه نام گوینده
- جستجوی فارسی و فینگلیش
- تقطیع عروضی، گردونه بحور و ابزارهای پژوهش در مرورگر
- ویجت آماده برای سایت

سایت: [pq.adicon.ir](https://pq.adicon.ir)، مستندات: [pq.adicon.ir/docs](https://pq.adicon.ir/docs)

## شروع سریع

</div>

```bash
# فال حافظ
curl "https://pq.adicon.ir/v1/fal"

# یک شعر تصادفی
curl "https://pq.adicon.ir/api/quotes?random=true&limit=1"

# جستجو
curl -G "https://pq.adicon.ir/v1/search" --data-urlencode "q=چو شمع"
```

```javascript
const res = await fetch("https://pq.adicon.ir/api/quotes/hafez?id=296")
const { data } = await res.json()
console.log(data[0].verses)
// [["در وفای عشق تو مشهور خوبانم چو شمع", "شب نشين کوی سربازان و رندانم چو شمع"], ...]
```

<div dir="rtl">

## اندپوینت‌ها

همه مسیرها با `GET` کار می‌کنند. پارامترها و نمونه قابل اجرا در [مستندات](https://pq.adicon.ir/docs) آمده است.

### نسخه ساده

| مسیر | توضیح |
|---|---|
| `/api/quotes` | گزیده شعرها، با فیلتر شاعر و دسته |
| `/api/quotes/hafez` | دیوان حافظ |
| `/api/quotes/shereno` | شعر نو |
| `/api/quotes/non-poetry` | سخنان بزرگان |
| `/api/quotes/search` | جستجو |
| `/api/poets`، `/api/categories` | فهرست‌ها |
| `/api/embed` | ویجت HTML |
| `/api/stats`، `/api/health` | آمار و سلامت |

سقف: ۱۲۰ درخواست در دقیقه برای هر نشانی.

### نسخه ساختاریافته

| مسیر | توضیح |
|---|---|
| `/v1/works`، `/v1/works/{id}` | آثار با بند، قالب و وزن |
| `/v1/works/random` | اثر تصادفی |
| `/v1/daily`، `/v1/fal` | شعر روز و فال حافظ |
| `/v1/search`، `/v1/suggest` | جستجو و پیشنهاد |
| `/v1/rhymes` | مصراع‌های هم‌پایان |
| `/v1/poets`، `/v1/collections` | شاعران و مجموعه‌ها |
| `/v1/forms`، `/v1/meters`، `/v1/tags`، `/v1/meta` | فهرست‌های کمکی |

سقف: ۱۰۰ درخواست در دقیقه برای هر نشانی. خطاها با قالب RFC 9457 برمی‌گردند.

## ویجت

</div>

```html
<iframe
  src="https://pq.adicon.ir/api/embed?theme=classic&poet=hafez"
  title="شعر فارسی"
  width="100%"
  height="500"
  style="border:0;max-width:420px"
  loading="lazy"
></iframe>
```

<div dir="rtl">

تنظیم و پیش‌نمایش: [pq.adicon.ir/embed](https://pq.adicon.ir/embed)

## اجرا روی سیستم خودتان

به [Bun](https://bun.sh) نیاز دارید. داده‌ها همراه مخزن هستند.

</div>

```bash
git clone https://github.com/arsamadineh/Persian-Quote-API.git
cd Persian-Quote-API
bun install
bun run dev        # http://localhost:3000
```

```bash
bun test           # آزمون‌ها
bun run typecheck
bun run build
```

<div dir="rtl">

## ساختار مخزن

| مسیر | محتوا |
|---|---|
| `app/`، `components/` | سایت و مسیرهای Next.js |
| `lib/engine/` | پیکربندی موتور و مسیرهای `/api` |
| `lib/data/` | داده و جستجوی `/api` |
| `data/canonical/` | داده ساختاریافته `/v1` |
| `packages/core/` | مسیرهای `/v1` |
| `packages/arud/`، `packages/poem/` | عروض و ساختار شعر |
| `packages/search/` | جستجو |
| `packages/mcp/`، `packages/sdk-ts/` | سرور MCP و کتابخانه TypeScript |

مسیریابی، کش و سقف درخواست با [موتور تیغ](https://github.com/arsamadineh/tigh) انجام می‌شود. توضیح کامل در [ARCHITECTURE.md](ARCHITECTURE.md) است.

## مشارکت

برای افزودن یا اصلاح شعر، [فرم مشارکت](https://pq.adicon.ir/contribute) یک issue آماده می‌سازد. برای تغییر کد، ابتدا [AGENTS.md](AGENTS.md) را بخوانید و تغییر را در `lib/changelog.ts` ثبت کنید.

## مجوز

کد با مجوز [MIT](LICENSE) منتشر شده است. مجوز کد شامل متن شعرها نیست: آثار کهن در مالکیت عمومی‌اند، اما آثار معاصر ممکن است حقوق نشر داشته باشند. پیش از انتشار یا استفاده تجاری، فیلد `rights` هر اثر و [شرایط استفاده](https://pq.adicon.ir/terms) را ببینید.

ساخته آرسام آدینه: [arsamadineh.ir](https://arsamadineh.ir)، [contact@arsamadineh.ir](mailto:contact@arsamadineh.ir)

</div>
