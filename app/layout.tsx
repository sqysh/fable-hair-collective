import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Albert_Sans } from "next/font/google";
import Script from "next/script";
import { THEME_INIT_SCRIPT } from "@/lib/daylight-script";
import { MOTION_INIT_SCRIPT } from "@/lib/motion-script";
import { site } from "@/lib/site";
import "./globals.css";

const GOOGLE_TAG_ID = "GTM-NH57QZRT";

const albertSans = Albert_Sans({
  variable: "--font-albert-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.name,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f2f3ee" },
    { media: "(prefers-color-scheme: dark)", color: "#11130f" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // The motion and theme scripts mark <html> before React takes over
    <html
      lang="en"
      className={`${albertSans.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: MOTION_INIT_SCRIPT }} />
        {/* Light by day, dark by night on Portsmouth time, set before anything paints */}
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="flex min-h-full flex-col">
        {children}
        {/* Vercel Web Analytics: page views without cookies */}
        <Analytics />
        <Script id="google-tag-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`}
        </Script>
        <Script
          src={`https://www.googletagmanager.com/gtm.js?id=${GOOGLE_TAG_ID}`}
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
