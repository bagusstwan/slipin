import type { Metadata } from "next";
import localFont from "next/font/local";
import { ToastProvider } from "@/components/ui/toast";
import "./globals.css";

const ibmPlexSans = localFont({
  src: [
    { path: "../fonts/IBMPlexSans-400.woff2", weight: "400", style: "normal" },
    { path: "../fonts/IBMPlexSans-500.woff2", weight: "500", style: "normal" },
    { path: "../fonts/IBMPlexSans-600.woff2", weight: "600", style: "normal" },
  ],
  display: "swap",
  variable: "--font-ibm-plex-sans",
});

const ibmPlexMono = localFont({
  src: "../fonts/IBMPlexMono-500.woff2",
  weight: "500",
  style: "normal",
  display: "swap",
  variable: "--font-ibm-plex-mono",
});

const ibmPlexSerif = localFont({
  src: "../fonts/IBMPlexSerif-500.woff2",
  weight: "500",
  style: "normal",
  display: "swap",
  variable: "--font-ibm-plex-serif",
});

export const metadata: Metadata = {
  title: "Slipin",
  description:
    "Platform laporan pendapatan bersih terverifikasi untuk pekerja gig.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${ibmPlexSans.variable} ${ibmPlexMono.variable} ${ibmPlexSerif.variable}`}
    >
      <body>
        <ToastProvider>{children}</ToastProvider>
      </body>
    </html>
  );
}
