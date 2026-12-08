import type { Metadata, Viewport } from "next";
import { Archivo, Geist_Mono } from "next/font/google";
import { SmoothScroll } from "@/components/SmoothScroll";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Send a Parcel from £2.53 | Tracked UK Courier | NREX",
  description:
    "Send parcels across the UK from £2.11 + VAT with free live tracking on every parcel. Drop off at 2,800+ lockers and ParcelShops, or book next day and same day collection.",
};

export const viewport: Viewport = {
  themeColor: "#070a09",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-GB" className={`${archivo.variable} ${geistMono.variable} antialiased`}>
      <body className="min-h-[100dvh] overflow-x-clip">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
