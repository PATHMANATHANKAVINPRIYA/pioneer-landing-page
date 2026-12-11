import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Header from "@/components/navigations/Header";
import Footer from "@/components/navigations/Footer";
import ThemeProvider from "@/components/ThemeProvider";
import PageLoader from "@/components/page-loader";
import ScrollToTop from "@/components/scroll-to-top";
import { Toaster } from "@/components/ui/sonner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Pioneer International Campus | Higher Education in Kandy",
  description:
    "Explore undergraduate, postgraduate, and professional pathways at Pioneer International Campus in Kandy, Sri Lanka.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full bg-background antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <script
          // Set the palette before the page paints so dark-mode reloads don't flash light.
          // Also arm the reload splash before first paint; it stays out of the way
          // for reduced-motion readers and when JavaScript is unavailable.
          dangerouslySetInnerHTML={{
            __html: `try{var s=localStorage.getItem("theme");var d=s==="dark"||((!s||s==="system")&&window.matchMedia("(prefers-color-scheme: dark)").matches);document.documentElement.classList.toggle("dark",d);if(!window.matchMedia("(prefers-reduced-motion: reduce)").matches){document.documentElement.classList.add("page-loading");}}catch(e){}`,
          }}
        />
        <PageLoader />
        <ThemeProvider>
          <ScrollToTop />
          <Header />
          {children}
          <Footer />
          <Toaster />
        </ThemeProvider>
        {process.env.NEXT_PUBLIC_CHATBOT_URL ? (
          <Script
            src={`${process.env.NEXT_PUBLIC_CHATBOT_URL}/embed.js`}
            data-vendor-id="vendor_123"
            strategy="lazyOnload"
          />
        ) : null}
      </body>
    </html>
  );
}
