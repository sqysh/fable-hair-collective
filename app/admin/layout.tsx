import type { Metadata } from "next";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  // Its own background so the dashboard palette covers the page, not just the content
  return <div className="theme-dashboard flex flex-1 flex-col bg-background text-foreground">{children}</div>;
}
