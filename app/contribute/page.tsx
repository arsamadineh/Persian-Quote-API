"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"
import { PageHeader, sectionTitle } from "@/components/page-header"
import { Button } from "@/components/ui/button"
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

const REPO = "https://github.com/arsamadineh/Persian-Quote-API"

const schema = z.object({
  poet: z.string().trim().min(2, { message: "نام شاعر را بنویسید." }),
  text: z.string().trim().min(10, { message: "متن شعر را کامل بنویسید." }),
  source: z.string().trim().min(2, { message: "نام کتاب یا نشانی منبع را بنویسید." }),
  translation: z.string().trim(),
})

type Values = z.infer<typeof schema>

const issueUrl = (v: Values) => {
  const body = [
    `### شاعر\n${v.poet}`,
    `### متن\n\`\`\`\n${v.text}\n\`\`\``,
    `### منبع\n${v.source}`,
    v.translation && `### ترجمه انگلیسی\n${v.translation}`,
  ]
    .filter(Boolean)
    .join("\n\n")
  return `${REPO}/issues/new?${new URLSearchParams({ title: `پیشنهاد شعر: ${v.poet}`, body })}`
}

const OTHER_WAYS = [
  { title: "گزارش خطای متن", desc: "اگر واژه یا سطری اشتباه است، نشانی شعر و متن درست را با منبع بنویسید.", href: `${REPO}/issues/new` },
  { title: "مشارکت در کد", desc: "مخزن را fork کنید، تغییر را با آزمون همراه کنید و Pull Request بفرستید.", href: `${REPO}/fork` },
  { title: "موتور تیغ", desc: "برای خطا یا پیشنهاد درباره کش، مسیریابی و سقف درخواست به مخزن تیغ بروید.", href: "https://github.com/arsamadineh/tigh/issues" },
]

export default function ContributePage() {
  const form = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { poet: "", text: "", source: "", translation: "" },
  })

  return (
    <div className="bg-background">
      <PageHeader
        title="پیشنهاد شعر و مشارکت"
        metre="--U- U-U- U--"
        lead="شعر تازه پیشنهاد دهید یا خطای یک متن را گزارش کنید. پیشنهادها در گیت‌هاب ثبت و پیش از افزودن با منبع مقابله می‌شوند."
      />

      <div className="container mx-auto grid max-w-6xl gap-12 px-4 py-10 md:py-14 lg:grid-cols-12 lg:gap-16">
        <section aria-labelledby="new" className="lg:col-span-7">
          <h2 id="new" className={sectionTitle}>
            پیشنهاد شعر
          </h2>
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit((v) => {
                window.open(issueUrl(v), "_blank", "noopener")
              })}
              className="mt-5 space-y-6"
            >
              <FormField
                control={form.control}
                name="poet"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>نام شاعر</FormLabel>
                    <FormControl>
                      <Input placeholder="حافظ شیرازی" className="h-11" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="text"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>متن شعر</FormLabel>
                    <FormControl>
                      <Textarea rows={7} className="font-naskh text-lg leading-loose" {...field} />
                    </FormControl>
                    <FormDescription>هر مصراع را در یک سطر بنویسید و بین بندها یک سطر خالی بگذارید.</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="source"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>منبع</FormLabel>
                    <FormControl>
                      <Input placeholder="نام کتاب، مصحح و شماره صفحه" className="h-11" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="translation"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>ترجمه انگلیسی (اختیاری)</FormLabel>
                    <FormControl>
                      <Textarea rows={3} dir="ltr" className="text-left" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="h-11 px-6">
                ادامه در گیت‌هاب
              </Button>
              <p className="text-sm text-muted-foreground">
                یک گزارش آماده در گیت‌هاب باز می‌شود. تا آن را خودتان نفرستید، چیزی ثبت نمی‌شود.
              </p>
            </form>
          </Form>
        </section>

        <section aria-labelledby="other" className="lg:col-span-5">
          <h2 id="other" className={sectionTitle}>
            راه‌های دیگر
          </h2>
          <ul className="mt-4 divide-y divide-border border-y border-border">
            {OTHER_WAYS.map((w) => (
              <li key={w.title}>
                <a href={w.href} target="_blank" rel="noopener noreferrer" className="group block py-5">
                  <span className="text-lg font-semibold group-hover:text-primary">{w.title}</span>
                  <span className="mt-1 block text-muted-foreground">{w.desc}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  )
}
