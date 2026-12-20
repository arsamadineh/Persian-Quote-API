import Link from "next/link"
import { FactTable, LegalPage, type LegalSection } from "@/components/legal-page"

export const metadata = {
  title: "حریم خصوصی",
  description: "چه داده‌ای در سایت و API اشعار فارسی پردازش می‌شود و چه چیزی ذخیره نمی‌شود.",
  alternates: { canonical: "/privacy" },
}

const REPO = "https://github.com/arsamadineh/Persian-Quote-API"

const sections: LegalSection[] = [
  {
    id: "scope",
    title: "دامنه این سند",
    body: (
      <p>
        این سند درباره وب‌سایت <span dir="ltr">pq.adicon.ir</span> و همه نشانی‌های API آن است. سرویس حساب کاربری،
        پرداخت و کلید API ندارد و برای استفاده از آن نام، ایمیل یا شماره تلفن نمی‌خواهیم.
      </p>
    ),
  },
  {
    id: "data",
    title: "داده‌هایی که پردازش می‌شود",
    body: (
      <FactTable
        rows={[
          ["نشانی اینترنتی (IP)", "برای شمارش سقف درخواست، موقت در حافظه سرور نگه داشته می‌شود و در پایگاه داده‌ای ثبت نمی‌شود."],
          ["عبارت جستجو", "برای پاسخ به همان درخواست خوانده می‌شود. پاسخ ممکن است چند ثانیه در کش حافظه بماند."],
          ["شمار درخواست‌ها", "تعداد درخواست، مسیر و زمان پاسخ به صورت جمعی و بدون مشخصات کاربر شمرده می‌شود و با راه‌اندازی دوباره صفر می‌شود."],
          ["نام، ایمیل و تلفن", "دریافت نمی‌شود."],
        ]}
      />
    ),
  },
  {
    id: "browser",
    title: "کوکی و حافظه مرورگر",
    body: (
      <>
        <p>سایت کوکی نمی‌گذارد. دو مقدار در حافظه محلی مرورگر شما ذخیره می‌شود و به سرور فرستاده نمی‌شود:</p>
        <ul>
          <li>پوسته انتخاب‌شده (روشن یا تیره)</li>
          <li>آخرین نسخه‌ای از تغییرات سایت که دیده‌اید، تا اعلان آن دوباره نشان داده نشود</li>
        </ul>
        <p>با پاک کردن داده‌های سایت در مرورگر، هر دو حذف می‌شوند.</p>
      </>
    ),
  },
  {
    id: "third-party",
    title: "سرویس‌های دیگر",
    body: (
      <>
        <p>سایت ابزار آمار بازدید، تبلیغ یا ردیابی ندارد. قلم‌ها هم از همین دامنه بارگذاری می‌شوند.</p>
        <ul>
          <li>
            سایت روی <a href="https://vercel.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer">Vercel</a>{" "}
            میزبانی می‌شود. این شرکت گزارش شبکه، از جمله نشانی اینترنتی، را طبق سیاست خودش نگه می‌دارد.
          </li>
          <li>
            کد و گزارش خطاها در <a href="https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement" target="_blank" rel="noopener noreferrer">GitHub</a>{" "}
            است. اگر آنجا چیزی بنویسید، سیاست همان سایت اعمال می‌شود.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "sharing",
    title: "فروش و واگذاری داده",
    body: <p>داده کاربران را نمی‌فروشیم و در اختیار تبلیغ‌کننده یا شرکت تحلیل داده نمی‌گذاریم.</p>,
  },
  {
    id: "security",
    title: "امنیت",
    body: (
      <p>
        ارتباط با سایت و API رمزنگاری‌شده (HTTPS) است. سرویس پایگاه داده کاربران ندارد و همه کد آن در{" "}
        <a href={REPO} target="_blank" rel="noopener noreferrer">مخزن عمومی</a> قابل بررسی است.
      </p>
    ),
  },
  {
    id: "changes",
    title: "تغییر این سند",
    body: (
      <p>
        با هر تغییر، تاریخ بالای صفحه عوض می‌شود و شرح آن در <Link href="/changelog">تاریخچه تغییرات</Link> می‌آید.
      </p>
    ),
  },
  {
    id: "contact",
    title: "پرسش و شکایت",
    body: (
      <p>
        به <a href="mailto:contact@arsamadineh.ir" dir="ltr">contact@arsamadineh.ir</a> بنویسید یا در{" "}
        <a href={`${REPO}/issues`} target="_blank" rel="noopener noreferrer">GitHub</a> گزارش ثبت کنید.
      </p>
    ),
  },
]

export default function PrivacyPage() {
  return (
    <LegalPage
      title="حریم خصوصی"
      lead="این صفحه می‌گوید هنگام استفاده از سایت و API چه داده‌ای پردازش می‌شود و چه مدت می‌ماند."
      updated="۲۹ آذر ۱۴۰۵"
      metre="U-- U-- U-- U-"
      summary={[
        "ثبت‌نام، کلید API و پرداخت وجود ندارد.",
        "سایت کوکی، تبلیغ و ابزار آمار بازدید ندارد.",
        "نشانی اینترنتی فقط برای سقف درخواست و به صورت موقت خوانده می‌شود.",
      ]}
      sections={sections}
    />
  )
}
