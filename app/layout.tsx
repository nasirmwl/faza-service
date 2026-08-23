import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    default: `${site.name} | Home repair & handyman`,
    template: `%s | ${site.name}`,
  },
  description:
    "Faza Service offers affordable home repair, plumbing, electrical, painting, carpentry, and furniture assembly.",
  icons: {
    icon: "/assets/logo/favicon.svg",
    apple: "/assets/logo/webclip.svg",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col bg-white font-sans">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
