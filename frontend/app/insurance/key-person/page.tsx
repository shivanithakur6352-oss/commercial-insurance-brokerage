import type { Metadata } from "next";
import ServicePage from "../ServicePage";

const description =
  "A business guide to key person insurance in India: identifying critical roles, assessing financial dependency, policy ownership and continuity planning.";

export const metadata: Metadata = {
  title: "Key Person Insurance in India: Business Guide",
  description,
  alternates: { canonical: "/insurance/key-person" },
  openGraph: {
    type: "article",
    title: "Key Person Insurance in India: Business Guide | CoverBridge",
    description,
    url: "/insurance/key-person",
  },
  twitter: {
    card: "summary",
    title: "Key Person Insurance in India: Business Guide | CoverBridge",
    description,
  },
};

export default function KeyPersonPage() {
  return <ServicePage
    eyebrow="BUSINESS INSURANCE GUIDE · INDIA"
    title="Key Person Insurance"
    canonicalPath="/insurance/key-person"
    intro="Key person insurance is an arrangement a business may explore to address specified financial effects if an individual whose contribution is important to the organisation experiences an insured event. The product, policy owner, beneficiary, insured event and tax treatment depend on the chosen structure, policy wording and applicable law."
    sections={[
      {
        heading: "What is key person insurance?",
        body: "A business may identify an individual whose knowledge, leadership, specialist skills, customer relationships or revenue contribution is important to its operations, and explore an insurance arrangement connected with that dependency. Any benefit is payable only for the insured event and circumstances defined in the policy. The phrase 'key person insurance' describes the business purpose; it does not by itself identify one standard policy wording.",
      },
      {
        heading: "Who could be a key person?",
        body: "The relevant person may be a founder, director, senior executive, technical specialist, sales leader or another individual whose unexpected absence could materially affect the business. The assessment should focus on measurable business dependency rather than seniority or job title alone.",
      },
      {
        heading: "How can a business assess its financial dependency?",
        body: "A business can document the likely financial consequences of losing the person's contribution. Consider:",
        bullets: [
          "Revenue, customer or supplier relationships that depend heavily on the individual",
          "Time and cost required to recruit or train a replacement",
          "Specialist knowledge, licences, credentials or operational responsibilities",
          "Debt, investor, contractual or project commitments that could be affected",
          "The expected time needed to restore normal operations",
        ],
      },
      {
        heading: "Policy ownership, beneficiary and consent",
        body: "Before exploring an arrangement, establish who would own the policy, who would pay premiums, who would receive any benefit, whose life is insured and what consent and disclosures are required. These details can affect the legal, commercial and tax treatment. Do not assume that the business is automatically the policy owner or beneficiary.",
      },
      {
        heading: "What should be checked in the policy?",
        body: "Review the insured event, sum assured, policy term, exclusions, waiting or survival conditions if applicable, premium obligations, claim documentation and any restrictions on assignment or ownership changes. The product and policy wording determine what is available; obtain qualified advice on legal, tax and accounting consequences.",
      },
      {
        heading: "Key person insurance is only one part of continuity planning",
        body: "A policy cannot replace a person or guarantee that a business will continue operating. Succession planning, documented processes, shared access to critical knowledge, delegated authority, cross-training and customer relationship plans are important complementary controls.",
      },
    ]}
    faqs={[
      {
        question: "What is key person insurance for a business?",
        answer: "It is an insurance arrangement a business may explore to address specified financial consequences of an insured event affecting an individual whose contribution is important to the organisation. The product structure, owner, beneficiary and insured event depend on the policy and applicable law.",
      },
      {
        question: "Who can be considered a key person?",
        answer: "A founder, director, senior executive, technical specialist or another person may be considered if the business can explain the financial dependency on their contribution. Eligibility and underwriting are determined by the insurer and applicable requirements.",
      },
      {
        question: "Is key person insurance the same as employee health insurance?",
        answer: "No. Employee health insurance generally addresses defined healthcare costs for insured members, while a key person arrangement is intended to address specified business financial exposure linked to an insured individual. The actual product structures and benefits differ.",
      },
      {
        question: "Is key person insurance the same as ordinary term life insurance?",
        answer: "Not necessarily. The business purpose, policy owner, premium payer, beneficiary and policy structure may differ. The label alone does not establish the legal or tax treatment; review the actual contract and obtain qualified advice.",
      },
      {
        question: "How much key person cover should a business consider?",
        answer: "There is no universal formula. A business can estimate financial dependency by considering replacement costs, lost contribution, debt or contractual commitments and the time needed to restore operations. Any amount remains subject to product availability and insurer underwriting.",
      },
      {
        question: "Does key person insurance guarantee business continuity?",
        answer: "No. It may provide a defined financial benefit for an insured event, subject to policy terms. It cannot replace operational knowledge, leadership or succession planning.",
      },
      {
        question: "Are key person insurance premiums always tax-deductible?",
        answer: "Do not assume that premiums or claim proceeds receive a particular tax treatment. Tax outcomes depend on the facts, policy structure and applicable law. Obtain advice from a qualified tax professional before making a decision.",
      },
    ]}
    sources={[
      {
        label: "IRDAI (Protection of Policyholders' Interests, Operations and Allied Matters of Insurers) Regulations, 2024",
        href: "https://www.financialservices.gov.in/sites/default/files/Act-Policies/2026-01/IRDAI--Protection-of--Policyholder-s-Interests--operations-and-allied-matters-of-insurers--Regulations--2024-01.pdf",
        note: "Official regulatory text on insurer policy wording and customer information; it does not define a standard key person product or its tax treatment.",
      },
    ]}
    related={[
      { href: "/insurance/directors-officers", label: "Directors and Officers Insurance" },
      { href: "/insurance/cyber-liability", label: "Cyber Liability Insurance" },
      { href: "/resources", label: "Business Insurance Resource Centre" },
    ]}
  />;
}
