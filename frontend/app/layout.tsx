import type { Metadata } from "next";
import "./globals.css";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://commercial-insurance-brokerage.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "CoverBridge | Commercial Insurance Information for Businesses",
    template: "%s | CoverBridge",
  },
  description:
    "Explore business insurance information covering Directors and Officers, Cyber Liability and Key Person risks. Submit an enquiry for follow-up through CoverBridge.",
  applicationName: "CoverBridge",
  verification: {
    google: "iP1FnSHDVPn0bxnMdHNcQCNGpM0GjOLl24BtGaweU_0",
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "CoverBridge",
    title: "CoverBridge | Commercial Insurance Information for Businesses",
    description:
      "Explore D&O, Cyber Liability and Key Person insurance information for businesses.",
    url: siteUrl,
  },
  twitter: {
    card: "summary",
    title: "CoverBridge | Commercial Insurance Information for Businesses",
    description:
      "Explore D&O, Cyber Liability and Key Person insurance information for businesses.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN">
      <body>{children}</body>
    </html>
  );
}
