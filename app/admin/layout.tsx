import type { Metadata } from "next";
import Link from "next/link";
import { LinkBody } from "@/components/link-body";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

const nav = [
  { href: "/admin/reviews", label: "Reviews" },
  { href: "/admin/google", label: "Google" },
] as const;

export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  // Its own background so the dashboard palette covers the page, not just the content
  return (
    <div className="theme-dashboard bg-background text-foreground flex flex-1 flex-col">
      <nav aria-label="Admin" className="border-border border-b">
        <ul className="mx-auto flex w-full max-w-3xl gap-6 px-4 py-4 text-sm sm:px-6">
          {nav.map(({ href, label }) => (
            <li key={href}>
              <Link href={href} className="text-muted hover:text-foreground">
                <LinkBody>{label}</LinkBody>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      {children}
    </div>
  );
}
