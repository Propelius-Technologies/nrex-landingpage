import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Geist, Geist_Mono } from "next/font/google";
import { SmoothScroll } from "@/components/SmoothScroll";
import { ModeProvider } from "@/lib/mode";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  axes: ["opsz", "wdth"],
  display: "swap",
});

const geist = Geist({ variable: "--font-geist", subsets: ["latin"], display: "swap" });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: "Send a Parcel from £2.53 | Tracked UK Courier | NREX",
  description:
    "Send parcels across the UK from £2.11 + VAT with free live tracking on every parcel. Drop off at 2,800+ lockers and ParcelShops, or book next day and same day collection.",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f3f5f3" },
    { media: "(prefers-color-scheme: dark)", color: "#0b0f0d" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-GB" className={`${bricolage.variable} ${geist.variable} ${geistMono.variable} antialiased`}>
      <body className="min-h-[100dvh] overflow-x-clip">
        <ModeProvider>
          <SmoothScroll>{children}</SmoothScroll>
        </ModeProvider>
      </body>
    </html>
  );
}
