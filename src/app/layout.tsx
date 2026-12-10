import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Suspense } from "react";
import "./globals.css";
import Header from "@/components/navigations/Header";
import Footer from "@/components/navigations/Footer";
import ThemeProvider from "@/components/ThemeProvider";
import ScrollToTop from "@/components/scroll-to-top";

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
        <Suspense>
          <ThemeProvider>
            <Suspense>
              <ScrollToTop />
            </Suspense>
            <Suspense>
              <Header />
            </Suspense>
            {children}
            <Footer />
          </ThemeProvider>
        </Suspense>
      </body>
    </html>
  );
}
