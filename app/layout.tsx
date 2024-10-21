import { cn } from "@/lib/utils";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { SpeedInsights } from '@vercel/speed-insights/next';
import { Analytics } from '@vercel/analytics/react';
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "@/components/ui/toaster";
import { SiteFooter } from "@/components/site-footer";
import { Link } from "lucide-react";
import { ModeToggle } from "@/components/toggle";
import MobileNav from "@/components/mobile-nav";
import { MainNav } from "@/components/main-nav";
import { buttonVariants } from "@/components/ui/button";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Quote AI",
  description: "Generate Daily Quotes",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" >
      <body
        className={cn(
          "relative flex min-h-screen w-full flex-col justify-center scroll-smooth bg-background font-sans antialiased",
        )}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >

          <main className="flex-1">
          <div className="flex min-h-screen flex-col">
        <header className="h-16 container sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
          <div className="flex h-16 items-center justify-between py-6 w-full">
            <MobileNav />
            <MainNav />
            <nav>
              <div className="md:flex">
                <div className="flex gap-4">
                  <ModeToggle />
                  <Link
                    href="https://tiktok.poptok.net"
                    className={cn(
                      buttonVariants({ variant: "default", size: "sm" }),
                      "px-4"
                    )}
                  >
                    Bắt đầu
                  </Link>
                </div>
              </div>
            </nav>
          </div>
        </header>
        {/* <HeroPage /> */}

        <main className="flex-1">{children}</main>
      </div>

      <SiteFooter />

          </main>
          <Analytics />
          <SpeedInsights />
          {/* </div>
           
          <SiteFooter /> */}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
