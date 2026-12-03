import type { Metadata } from "next";
import ServicePage from "../ServicePage";

const description =
  "Learn about cyber liability insurance, data breach response, ransomware exposure, business interruption and policy considerations for Indian businesses.";

export const metadata: Metadata = {
  title: "Cyber Liability Insurance: Business Guide",
  description,
  alternates: { canonical: "/insurance/cyber-liability" },
  openGraph: {
    type: "article",
    title: "Cyber Liability Insurance: Business Guide | CoverBridge",
    description,
    url: "/insurance/cyber-liability",
  },
  twitter: {
    card: "summary",
    title: "Cyber Liability Insurance: Business Guide | CoverBridge",
    description,
  },
};

export default function CyberLiabilityPage() {
  return <ServicePage
    eyebrow="BUSINESS INSURANCE GUIDE"
    title="Cyber Liability Insurance"
    canonicalPath="/insurance/cyber-liability"
    intro="Cyber liability insurance is designed to address specified financial consequences of certain cyber incidents. The scope of protection varies significantly by insurer and policy wording; it does not replace cybersecurity controls or incident-response planning."
    sections={[
      { heading: "What is cyber liability insurance?", body: "Cyber insurance may respond to defined first-party costs and third-party liabilities arising from covered cyber events. Depending on the policy, this can include incident response services, forensic investigation, legal support, notification expenses, liability claims or business interruption." },
      { heading: "Which businesses may assess cyber cover?", body: "Businesses that store customer information, process payments, depend on cloud services, operate online platforms or hold sensitive commercial data may assess their cyber exposure. Company size alone does not determine the level of risk." },
      { heading: "Risks and policy features to review", body: "The exact cover must be confirmed from the policy schedule, wording and endorsements.", bullets: ["Data breach and privacy liability definitions", "Ransomware and cyber extortion provisions", "Business interruption waiting periods and limits", "Incident response and forensic costs", "Social engineering, funds transfer fraud and their sub-limits", "Security conditions, warranties and exclusions"] },
      { heading: "Insurance is not a substitute for security", body: "Maintain multi-factor authentication, tested backups, access controls, patching, staff training and a documented incident-response plan. Insurers may ask about these controls when assessing a proposal." },
    ]}
    faqs={[
      { question: "Does cyber insurance always cover ransomware?", answer: "No. Ransomware and cyber extortion treatment varies. Exclusions, sanctions restrictions, sub-limits, security conditions and other terms may apply." },
      { question: "Does cyber insurance replace cybersecurity measures?", answer: "No. Insurance is a financial risk-transfer tool and does not prevent attacks. Strong security and response practices remain essential." },
      { question: "Can a small business need cyber insurance?", answer: "A small business may have meaningful exposure if it relies on digital systems, handles personal data or depends on online operations. The decision should be based on a risk assessment." },
      { question: "What information may be requested for a cyber insurance enquiry?", answer: "Questions may cover the business's data, systems, security controls, incident history, third-party dependencies, revenue and requested limits. Requirements vary by insurer." },
    ]}
    related={[
      { href: "/insurance/directors-officers", label: "Directors and Officers Insurance" },
      { href: "/insurance/key-person", label: "Key Person Insurance" },
    ]}
  />;
}
