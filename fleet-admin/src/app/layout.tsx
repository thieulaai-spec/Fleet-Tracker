import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import 'mapbox-gl/dist/mapbox-gl.css';

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Fleet-Tracker Admin",
  description: "Fleet management and real-time GPS tracking dashboard",
};

import { AppLayout } from "@/components/layout/AppLayout";
import { Providers } from "@/components/providers/Providers";

import { Toaster } from "sonner";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        <Providers>
          <AppLayout>{children}</AppLayout>
          <Toaster richColors position="top-right" />
        </Providers>
      </body>
    </html>
  );
}
