import type { Metadata } from "next";
import Script from "next/script";
import GoogleAnalyticsPageView from "./GoogleAnalyticsPageView";
import "./globals.css";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://commercial-insurance-brokerage.vercel.app";
const gaId = process.env.NEXT_PUBLIC_GA_ID || "G-E2L8LZVD9N";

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

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "CoverBridge",
      url: siteUrl,
      description:
        "A business insurance information and enquiry platform covering Directors and Officers, Cyber Liability and Key Person risks.",
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      name: "CoverBridge",
      url: siteUrl,
      publisher: { "@id": `${siteUrl}/#organization` },
      inLanguage: "en-IN",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN">
      <body>
        {gaId ? (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){window.dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${gaId}', { send_page_view: false });
              `}
            </Script>
          </>
        ) : null}
        {gaId ? <GoogleAnalyticsPageView /> : null}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}
