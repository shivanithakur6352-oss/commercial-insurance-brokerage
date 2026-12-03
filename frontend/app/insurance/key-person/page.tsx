import type { Metadata } from "next";
import ServicePage from "../ServicePage";

const description =
  "Understand key person insurance, business continuity considerations, important policy questions and how businesses can assess key-person risk.";

export const metadata: Metadata = {
  title: "Key Person Insurance: Business Continuity Guide",
  description,
  alternates: { canonical: "/insurance/key-person" },
  openGraph: {
    type: "article",
    title: "Key Person Insurance: Business Continuity Guide | CoverBridge",
    description,
    url: "/insurance/key-person",
  },
  twitter: {
    card: "summary",
    title: "Key Person Insurance: Business Continuity Guide | CoverBridge",
    description,
  },
};

export default function KeyPersonPage() {
  return <ServicePage
    eyebrow="BUSINESS INSURANCE GUIDE"
    title="Key Person Insurance"
    canonicalPath="/insurance/key-person"
    intro="Key person insurance is a business protection arrangement intended to help an organisation manage certain financial effects associated with the death or other insured event affecting a person whose contribution is important to the business. Product structure and benefits depend on the policy and applicable law."
    sections={[
      { heading: "What is key person insurance?", body: "A business may arrange insurance on the life of a person whose skills, leadership, relationships or specialist knowledge are important to its operations. Depending on the product and policy terms, a claim payment may help the business manage defined financial disruption." },
      { heading: "Who might be considered a key person?", body: "A key person could be a founder, senior executive, technical specialist, revenue leader or another individual whose absence could materially affect the organisation. The business should identify the financial dependency rather than rely only on job title." },
      { heading: "What should a business consider?", body: "The appropriate arrangement depends on the business's needs, ownership structure, insurable interest requirements, product type and applicable law.", bullets: ["The financial impact of losing the person's contribution", "Who owns the policy and who is the beneficiary", "Consent, disclosures and underwriting requirements", "Policy term, sum assured and exclusions", "Tax, accounting and legal treatment verified with qualified advisers"] },
      { heading: "Key person cover and continuity planning", body: "Insurance may form one part of a continuity plan. Succession planning, knowledge transfer, delegated authority, documented processes and customer relationship continuity remain important." },
    ]}
    faqs={[
      { question: "Is key person insurance the same as employee health insurance?", answer: "No. They are different arrangements with different purposes, insured events, beneficiaries and policy terms." },
      { question: "Can a startup insure its founder?", answer: "A business may explore this where the product, insurable interest, consent, underwriting and legal requirements are satisfied. The structure should be reviewed by qualified advisers." },
      { question: "How much key person cover does a business need?", answer: "There is no universal amount. Businesses can assess financial dependency, replacement costs, revenue impact, debt obligations and continuity needs with qualified financial and insurance professionals." },
      { question: "Does key person insurance guarantee business continuity?", answer: "No. It may provide a financial benefit for a defined insured event, subject to policy terms. It cannot replace operational succession and continuity planning." },
    ]}
    related={[
      { href: "/insurance/directors-officers", label: "Directors and Officers Insurance" },
      { href: "/insurance/cyber-liability", label: "Cyber Liability Insurance" },
    ]}
  />;
}
