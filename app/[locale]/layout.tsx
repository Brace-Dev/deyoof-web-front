import type { Metadata } from "next";
import { Cairo, Poppins } from "next/font/google";
import "../globals.css";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { getLocale, getMessages, getTranslations } from "next-intl/server";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { Toaster } from "sonner";
import { QueryProvider } from "@/lib/query-provider";

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = await getTranslations({ locale, namespace: "index" });
  return {
    title: t("site_title"),
    description: t("site_description"),
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getLocale();
  const messages = await getMessages();
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const dir = locale === "ar" ? "rtl" : "ltr";
  return (
    <html lang={locale} dir={dir} className="2xl:text-[1vw]">
      <head>
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body
        className={`${cairo.variable} ${poppins.variable} font-sans antialiased`}
      >
         <NextIntlClientProvider locale={locale} messages={messages}>
          <QueryProvider>
            <main className="min-h-screen flex flex-col bg-background">
              <Header />
              <div className="flex-1">{children}</div>
              <Footer />
              <Toaster />
            </main>
          </QueryProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
