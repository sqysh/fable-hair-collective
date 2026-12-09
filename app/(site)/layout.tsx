import { Marcellus } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { hairSalonJsonLd } from "@/lib/structured-data";

const marcellus = Marcellus({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-marcellus",
});

export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    // `contents` keeps the body's flex column intact while scoping the site theme
    <div className={`${marcellus.variable} theme-site contents`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: hairSalonJsonLd() }} />
      <SiteHeader />
      {/* Full width so sections can bleed edge to edge; each one sets its own width with <Container> */}
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </div>
  );
}
