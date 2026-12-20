import type { MetadataRoute } from "next"

const SITE_URL = "https://pq.adicon.ir"

// همهٔ خزنده‌ها، از جمله خزنده‌های مدل‌های زبانی، اجازهٔ خواندن کل سایت را دارند.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  }
}
