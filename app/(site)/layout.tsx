import { Bodoni_Moda, Caveat, Marcellus } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SqyshWidget } from "@/components/sqysh/sqysh-widget";
import { hairSalonJsonLd } from "@/lib/structured-data";

const marcellus = Marcellus({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-marcellus",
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
      <SiteHeader />
      {/* Full width so sections can bleed edge to edge; each one sets its own width with <Container> */}
      <main className="flex-1">{children}</main>
      <SiteFooter />
      <SqyshWidget />
    </div>
  );
}
