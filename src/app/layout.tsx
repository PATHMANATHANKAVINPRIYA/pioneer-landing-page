import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
      data-scroll-behavior="smooth"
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
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-primary-foreground focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
        >
          Skip to main content
        </a>
        <ThemeProvider>
          <ScrollToTop />
          <Header />
          {children}
          <Footer />
          <Toaster />
        </ThemeProvider>
        <script src="https://chatbot-user-ten.vercel.app/embed.js" data-bot-id="6b478ed4-d20c-4dc0-932c-632cddb3c604" data-vendor-id="85099ec8-644c-4e8b-9f1a-54273bbe26e2" defer></script>
      </body>
    </html>
  );
}
