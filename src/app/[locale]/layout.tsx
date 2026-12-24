import type { Metadata, Viewport } from "next";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import localFont from "next/font/local";
import { notFound } from "next/navigation";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { dirOf, routing } from "@/i18n/routing";
import "../globals.css";

const jost = localFont({ src: "../../fonts/jost.woff2", weight: "400 700", variable: "--font-jost" });
const instrument = localFont({ src: "../../fonts/instrument-sans.woff2", weight: "400 700", variable: "--font-instrument" });

type Props = { children: React.ReactNode; params: Promise<{ locale: string }> };

export const generateStaticParams = () => routing.locales.map((locale) => ({ locale }));

export const viewport: Viewport = { themeColor: "#b49057" };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  return {
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
    title: { default: t("title"), template: `%s | ${t("title")}` },
    description: t("description"),
    manifest: "/site.webmanifest",
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "16x16 32x32 48x48" },
        { url: "/icon.svg", type: "image/svg+xml" },
      ],
      apple: "/apple-touch-icon.png",
    },
    openGraph: { type: "website", siteName: t("title"), images: [{ url: "/og.png", width: 1200, height: 630 }] },
    robots: { index: false, follow: false }, // à retirer à la mise en ligne
  };
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  return (
    <html lang={locale} dir={dirOf(locale)} className={`${jost.variable} ${instrument.variable}`}>
      <body>
        {/* Fournit la langue aux composants client (liens) ; les textes restent côté serveur. */}
        <NextIntlClientProvider messages={null}>
          <SiteHeader />
          {children}
          <SiteFooter />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
