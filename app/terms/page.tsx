import Link from "next/link"
import { InlineCode } from "@/components/code-block"
import { FactTable, LegalPage, type LegalSection } from "@/components/legal-page"

export const metadata = {
  title: "شرایط استفاده",
  description: "مجوز کد، وضعیت حقوقی آثار، سقف درخواست و مسئولیت‌ها در API اشعار فارسی.",
  alternates: { canonical: "/terms" },
}

const REPO = "https://github.com/arsamadineh/Persian-Quote-API"

const sections: LegalSection[] = [
  {
    id: "acceptance",
    title: "پذیرش شرایط",
    body: <p>استفاده از سایت یا API به معنی پذیرش این شرایط است. اگر با بخشی از آن موافق نیستید، از سرویس استفاده نکنید.</p>,
  },
  {
    id: "code",
    title: "مجوز کد",
    body: (
      <p>
        کد این پروژه با مجوز MIT منتشر شده است. می‌توانید آن را تغییر دهید، دوباره منتشر کنید و در کار تجاری به کار
        ببرید. متن مجوز در فایل <InlineCode>LICENSE</InlineCode> <a href={REPO} target="_blank" rel="noopener noreferrer">مخزن</a> است.
      </p>
    ),
  },
  {
    id: "content",
    title: "حقوق آثار",
    body: (
      <>
        <p>مجوز کد شامل متن شعرها نمی‌شود. وضعیت هر اثر جداست:</p>
        <FactTable
          rows={[
            ["شاعران کلاسیک", "آثار حافظ، سعدی، مولانا و فردوسی در مالکیت عمومی است و استفاده از آن محدودیتی ندارد."],
            ["شاعران معاصر", "حقوق بسیاری از این آثار همچنان متعلق به شاعر یا وارثان اوست. برای چاپ یا استفاده تجاری از صاحب اثر اجازه بگیرید."],
          ]}
        />
        <p>
          فیلد <InlineCode>rights</InlineCode> در <InlineCode>/v1/works</InlineCode> و فیلد{" "}
          <InlineCode>rights_summary</InlineCode> در <InlineCode>/v1/poets</InlineCode> وضعیت ثبت‌شده را نشان می‌دهد. این
          داده برای راهنمایی است و جای مشاوره حقوقی را نمی‌گیرد.
        </p>
        <p>ادعایی بر مالکیت آثار نداریم. اگر صاحب اثری هستید و حذف آن را می‌خواهید، با ما تماس بگیرید.</p>
      </>
    ),
  },
  {
    id: "attribution",
    title: "نام شاعر و منبع",
    body: <p>نام بردن از این سرویس لازم نیست. نام شاعر را کنار شعر بیاورید.</p>,
  },
  {
    id: "limits",
    title: "سقف درخواست",
    body: (
      <>
        <FactTable
          rows={[
            [<InlineCode key="a">/api</InlineCode>, "۱۲۰ درخواست در دقیقه برای هر نشانی اینترنتی"],
            [<InlineCode key="b">/v1</InlineCode>, "۱۰۰ درخواست در دقیقه برای هر نشانی اینترنتی"],
            ["تعداد نتیجه", "حداکثر ۱۰۰ مورد در هر درخواست"],
          ]}
        />
        <p>
          پس از این سقف، پاسخ <InlineCode>429</InlineCode> با هدر <InlineCode>Retry-After</InlineCode> می‌آید. پاسخ‌ها را
          در برنامه خود نگه دارید تا درخواست تکراری نفرستید. برای مصرف بیشتر، نسخه خودتان را راه‌اندازی کنید؛ مراحل در{" "}
          <Link href="/docs#self-host">مستندات</Link> آمده است.
        </p>
      </>
    ),
  },
  {
    id: "prohibited",
    title: "کارهای غیرمجاز",
    body: (
      <ul>
        <li>دور زدن سقف درخواست یا تلاش برای از کار انداختن سرویس</li>
        <li>انتشار شعر به نام کسی جز شاعر آن</li>
        <li>استفاده از سرویس برای نفرت‌پراکنی یا ترویج خشونت</li>
      </ul>
    ),
  },
  {
    id: "availability",
    title: "در دسترس بودن سرویس",
    body: (
      <p>
        سرویس رایگان است و تضمین پایداری (SLA) ندارد. ممکن است برای نگهداری یا به علت خطا از دسترس خارج شود. نشانی‌های
        موجود را تا جای ممکن تغییر نمی‌دهیم و تغییرها را در <Link href="/changelog">تاریخچه تغییرات</Link> می‌نویسیم.
      </p>
    ),
  },
  {
    id: "liability",
    title: "نبود ضمانت و مسئولیت",
    body: (
      <p>
        سرویس و داده‌های آن «همان‌گونه که هست» و بدون ضمانت صریح یا ضمنی ارائه می‌شود. درستی و کامل بودن متن‌ها تضمین
        نمی‌شود. توسعه‌دهنده و مشارکت‌کنندگان در برابر خسارت ناشی از استفاده، قطعی یا خطای داده مسئول نیستند.
      </p>
    ),
  },
  {
    id: "contact",
    title: "تماس و اختلاف",
    body: (
      <p>
        پرسش، درخواست حذف یا اختلاف را به <a href="mailto:contact@arsamadineh.ir" dir="ltr">contact@arsamadineh.ir</a>{" "}
        بفرستید یا در <a href={`${REPO}/issues`} target="_blank" rel="noopener noreferrer">GitHub</a> ثبت کنید. اگر به
        نتیجه نرسیم، موضوع به مرجع صالح سپرده می‌شود.
      </p>
    ),
  },
]

export default function TermsPage() {
  return (
    <LegalPage
      title="شرایط استفاده"
      lead="مجوز کد، حقوق شعرها، سقف درخواست و حدود مسئولیت ما در این صفحه آمده است."
      updated="۲۹ آذر ۱۴۰۵"
      metre="--U- -U-- --U- -U-"
      summary={[
        "استفاده از سرویس و کد آن رایگان است.",
        "آثار کلاسیک آزادند؛ برای چاپ یا استفاده تجاری از شعر معاصر اجازه صاحب اثر لازم است.",
        <>
          سقف درخواست ۱۲۰ در دقیقه برای <InlineCode>/api</InlineCode> و ۱۰۰ در دقیقه برای <InlineCode>/v1</InlineCode> است.
        </>,
      ]}
      sections={sections}
    />
  )
}
