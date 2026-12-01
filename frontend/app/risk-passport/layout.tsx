import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Business Risk Passport",
  robots: { index: false, follow: false },
};

export default function RiskPassportLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
