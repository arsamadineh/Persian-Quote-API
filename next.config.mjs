/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: [
    "@persian-quote/schema",
    "@persian-quote/persian",
    "@persian-quote/poem",
    "@persian-quote/core",
    "@persian-quote/search",
    "@persian-quote/arud",
    "@persian-quote/tools",
  ],
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  // ── بهینه‌سازی‌های سئو و امنیت ─────────────────────
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          // کمک به موتورهای جستجو برای تشخیص زبان اصلی محتوا
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          {
            key: "Strict-Transport-Security",
            value: "max-age=31536000; includeSubDomains",
          },
        ],
      },
      {
        // ویجت باید در سایت‌های دیگر هم باز شود.
        source: "/((?!api/embed).*)",
        headers: [{ key: "X-Frame-Options", value: "SAMEORIGIN" }],
      },
      {
        source: "/fonts/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
      {
        // فایل‌های متنی برای خزنده‌ها (llms.txt و غیره)
        source: "/llms.txt",
        headers: [
          { key: "Content-Type", value: "text/plain; charset=utf-8" },
          { key: "Cache-Control", value: "public, max-age=3600, s-maxage=3600" },
        ],
      },
      {
        source: "/llms-full.txt",
        headers: [
          { key: "Content-Type", value: "text/plain; charset=utf-8" },
          { key: "Cache-Control", value: "public, max-age=3600, s-maxage=3600" },
        ],
      },
      {
        // تصاویر SVG: اجازه caching طولانی
        source: "/((?!api).*)",
        headers: [
          { key: "X-Robots-Tag", value: "all, max-image-preview:large" },
        ],
      },
    ]
  },
  poweredByHeader: false,
  reactStrictMode: true,
}

export default nextConfig
