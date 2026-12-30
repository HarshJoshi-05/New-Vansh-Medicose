import type { Metadata } from "next";
import "@fontsource/manrope/400.css";
import "@fontsource/manrope/500.css";
import "@fontsource/manrope/600.css";
import "@fontsource/manrope/700.css";
import "@fontsource/manrope/800.css";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://new-vansh-medicose.vercel.app"
  ),
  title: "New Vansh Medicose — Trusted Care & UPFSDA Compliance | Sector 62 Noida",
  description:
    "UPFSDA compliance showcase, retail drug licenses, registered pharmacist duty roster, batch-tracked medicine stock, cold-chain logs, and customer reviews for New Vansh Medicose & Departmental Store, Sector 62 Noida.",
  keywords: [
    "New Vansh Medicose",
    "New Vansh Medicose & Departmental Store",
    "Sector 62 Noida Pharmacy",
    "Chemist near Fortis Hospital Noida",
    "Shiv Park B-Block Market Noida",
    "UPFSDA Compliant Pharmacy",
  ],
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
  openGraph: {
    title: "New Vansh Medicose — Sector 62 Noida",
    description:
      "Retail drug licenses, registered pharmacist duty roster, batch-tracked medicine stock, cold-chain logs, and store location in Sector 62, Noida.",
    type: "website",
    locale: "en_IN",
    images: ["/storefront.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#f4f7f5] text-slate-900 antialiased selection:bg-emerald-100 selection:text-emerald-900">
        {children}
      </body>
    </html>
  );
}
