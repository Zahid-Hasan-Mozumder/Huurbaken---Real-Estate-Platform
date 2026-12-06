import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { LanguageProvider } from "@/lib/i18n/LanguageProvider";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Huurbaken — Directe aankoop van verhuurde woningen en panden",
    template: "%s | Huurbaken",
  },
  description:
    "Huurbaken koopt verhuurde woningen en woonpanden rechtstreeks van eigenaren. Discreet, zeker en zonder makelaarskosten.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="nl"
      className={`${plusJakartaSans.variable} ${inter.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col bg-canvas text-ink-900 font-sans selection:bg-forest-900 selection:text-canvas">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
