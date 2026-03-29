import type { Metadata } from "next";
import localFont from "next/font/local";
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

const satoshiDisplay = localFont({
  src: "../public/fonts/SatoshiDisplay.ttf",
  variable: "--font-satoshi-display",
  display: "swap",
});

const satoshiMono = localFont({
  src: "../public/fonts/SatoshiMono.ttf",
  variable: "--font-satoshi-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "RouteIQ | Intelligent Bedrock LLM Routing",
  description:
    "RouteIQ dynamically routes prompts across Amazon Bedrock models to optimize cost, quality, and latency.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${satoshiDisplay.variable} ${satoshiMono.variable} h-full`}
    >
      <body className="flex min-h-full flex-col">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange={false}
        >
          {children}
          <Toaster position="bottom-right" richColors />
        </ThemeProvider>
      </body>
    </html>
  );
}
