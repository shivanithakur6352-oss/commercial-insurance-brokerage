import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://commercial-insurance-brokerage.vercel.app";
const gaId = process.env.NEXT_PUBLIC_GA_ID;

const siteDescription =
  "Independent educational guides to business insurance in India, including Directors and Officers (D&O), cyber liability and key person risk. Learn key policy terms, exclusions and questions to ask.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Business Insurance Guides in India | CoverBridge",
    template: "%s | CoverBridge",
  },
  description: siteDescription,
  applicationName: "CoverBridge",
  alternates: {
    canonical: "/",
  },
  verification: {
    google: "iP1FnSHDVPn0bxnMdHNcQCNGpM0GjOLl24BtGaweU_0",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "CoverBridge",
    title: "Business Insurance Guides in India | CoverBridge",
    description: siteDescription,
    url: siteUrl,
  },
  twitter: {
    card: "summary",
    title: "Business Insurance Guides in India | CoverBridge",
    description: siteDescription,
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
        "An independent educational information and technology platform covering business insurance topics. CoverBridge is not an insurer or licensed insurance intermediary and does not arrange, recommend, sell or place insurance.",
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      name: "CoverBridge",
      url: siteUrl,
      publisher: { "@id": `${siteUrl}/#organization` },
      inLanguage: "en-IN",
    },
    {
      "@type": "WebPage",
      "@id": `${siteUrl}/#webpage`,
      url: siteUrl,
      name: "Business Insurance Guides in India | CoverBridge",
      description: siteDescription,
      isPartOf: { "@id": `${siteUrl}/#website` },
      about: [
        { "@type": "Thing", name: "Directors and Officers insurance" },
        { "@type": "Thing", name: "Cyber liability insurance" },
        { "@type": "Thing", name: "Key person insurance" },
      ],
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
                gtag('config', '${gaId}');
              `}
            </Script>
          </>
        ) : null}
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
