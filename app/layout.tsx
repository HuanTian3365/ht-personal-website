import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { profile } from "@/lib/content";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: `${profile.nameCn} · ${profile.nameEn}`,
  description: profile.role,
};

const themeScript = `try{var q=new URLSearchParams(location.search).get('theme');var m=q||localStorage.getItem('ht-theme')||'dark';document.documentElement.setAttribute('data-theme',m);}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="zh-CN"
      className={`${geistSans.variable} ${geistMono.variable} h-full scroll-smooth antialiased motion-reduce:scroll-auto`}
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col overflow-x-hidden bg-page font-sans text-base leading-[1.7] text-ink antialiased transition-[background-color,color] duration-[400ms] selection:bg-accent selection:text-accent-ink">
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <div className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-0.5">
          <div className="h-full origin-left bg-accent [animation-timeline:scroll(root)] [transform:scaleX(0)] animate-grow-x" />
        </div>
        <Nav />
        <main className="flex flex-1 flex-col">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
