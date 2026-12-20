const digits = new Intl.NumberFormat("fa-IR")

/** عدد با رقم فارسی و جداکنندهٔ هزارگان */
export const fa = (value: number) => digits.format(value)

/** رقم‌های یک رشته (تاریخ، نسخه، عنوان) را فارسی می‌کند و بقیه را دست نمی‌زند */
export const faDigits = (value: string | number) =>
  String(value).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)])

/** رقم فارسی را برای نشانی و شناسهٔ لنگر لاتین می‌کند */
export const latinDigits = (value: string) =>
  value.replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d)))
