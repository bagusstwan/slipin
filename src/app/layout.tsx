import type { Metadata } from "next";
import localFont from "next/font/local";
import { ToastProvider } from "@/components/ui/toast";
import "./globals.css";

const plusJakartaSans = localFont({
  src: "../fonts/PlusJakartaSans-Variable.woff2",
  weight: "400 600",
  style: "normal",
  display: "swap",
  variable: "--font-plus-jakarta",
});

const jetbrainsMono = localFont({
  src: "../fonts/JetBrainsMono-Variable.woff2",
  weight: "400 500",
  style: "normal",
  display: "swap",
  variable: "--font-jetbrains-mono",
});

const fraunces = localFont({
  src: "../fonts/Fraunces-Variable.woff2",
  weight: "500 600",
  style: "normal",
  display: "swap",
  variable: "--font-fraunces",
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
      className={`${plusJakartaSans.variable} ${jetbrainsMono.variable} ${fraunces.variable}`}
    >
      <body>
        <ToastProvider>{children}</ToastProvider>
      </body>
    </html>
  );
}
