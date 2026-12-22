import { Bodoni_Moda, Caveat, Marcellus } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SqyshWidget } from "@/components/sqysh/sqysh-widget";
import { hairSalonJsonLd } from "@/lib/structured-data";

// Only Bodoni Moda is preloaded: it draws "Come in.", the first thing the home page shows. The
// others load as they're needed, so they don't hold up that headline on slow phones
const marcellus = Marcellus({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-marcellus",
  preload: false,
});

// The home page's editorial display face and its handwritten notes
const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-bodoni",
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
  preload: false,
});

export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    // `contents` keeps the body's flex column intact while scoping the display font
    <div
      className={`${marcellus.variable} ${bodoni.variable} ${caveat.variable} contents`}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: hairSalonJsonLd() }}
      />
      {/* Lets keyboard users jump past the header links on every page */}
      <a
        href="#main"
        className="focus:bg-trim focus:text-wall sr-only z-60 px-4 py-3 text-sm font-semibold focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <SiteHeader />
      {/* Full width so sections can bleed edge to edge; each one sets its own width with <Container> */}
      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        {children}
      </main>
      <SiteFooter />
      <SqyshWidget />
    </div>
  );
}
