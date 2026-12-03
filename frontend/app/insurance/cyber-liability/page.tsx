import type { Metadata } from "next";
import ServicePage from "../ServicePage";

const description =
  "Understand cyber liability insurance in India, data-breach response, ransomware, business interruption, security conditions and policy exclusions.";

export const metadata: Metadata = {
  title: "Cyber Liability Insurance in India: Business Guide",
  description,
  alternates: { canonical: "/insurance/cyber-liability" },
  openGraph: {
    type: "article",
    title: "Cyber Liability Insurance in India: Business Guide | CoverBridge",
    description,
    url: "/insurance/cyber-liability",
  },
  twitter: {
    card: "summary",
    title: "Cyber Liability Insurance in India: Business Guide | CoverBridge",
    description,
  },
};

export default function CyberLiabilityPage() {
  return <ServicePage
    eyebrow="BUSINESS INSURANCE GUIDE · INDIA"
    title="Cyber Liability Insurance"
    canonicalPath="/insurance/cyber-liability"
    intro="Cyber liability insurance is designed to respond to specified financial consequences of covered cyber events. Depending on the policy, this may include certain incident-response costs, business interruption losses or third-party claims. Cover varies by insurer and wording, and insurance does not prevent incidents or replace security controls."
    sections={[
      {
        heading: "What is cyber liability insurance?",
        body: "Cyber insurance may combine first-party cover for defined costs incurred by the insured business with third-party cover for specified liabilities to others. The exact events, costs, services, limits and conditions must be checked in the policy schedule, wording and endorsements.",
      },
      {
        heading: "What types of cyber loss may a policy address?",
        body: "Subject to the wording, a policy may address some of the following categories. Their inclusion is not guaranteed and each may have separate conditions or sub-limits:",
        bullets: [
          "Incident response, forensic investigation and specialist support",
          "Legal advice, notification and certain data-restoration expenses",
          "Privacy or network-security liability claims by third parties",
          "Business interruption following a covered system interruption",
          "Cyber extortion or ransomware-related costs where expressly covered",
          "Certain dependent-system, cloud-provider or service-provider interruptions where included",
        ],
      },
      {
        heading: "Which businesses should assess cyber exposure?",
        body: "Any organisation that depends on email, cloud platforms, digital payments, customer or employee information, connected suppliers or online services may have cyber exposure. A small organisation can still experience material disruption. Risk assessment should consider the data held, systems relied on, access privileges, supplier dependencies and ability to recover operations.",
      },
      {
        heading: "Policy wording questions: ransomware, fraud and interruption",
        body: "Do not assume that a cyber policy covers every ransomware demand, fraudulent transfer or outage. Check whether social engineering and funds-transfer fraud are included or excluded, whether separate sub-limits apply, how a security failure is treated, what waiting period applies to interruption, and whether the affected system or supplier meets the policy definition.",
      },
      {
        heading: "Security controls and incident readiness",
        body: "Insurance is not a substitute for preventive and response measures. Organisations should consider multi-factor authentication, least-privilege access, timely patching, tested offline or protected backups, endpoint protection, staff awareness, supplier oversight and a rehearsed incident-response plan. Insurers may ask about controls, and policy conditions may make them relevant to coverage.",
      },
      {
        heading: "India-specific cyber incident reporting context",
        body: "CERT-In has issued directions under section 70B of the Information Technology Act covering specified entities, cyber incidents and operational requirements. The directions include a six-hour reporting requirement for the cyber incidents listed in the directions, measured from noticing or being informed of the incident. Applicability and the exact reporting obligation must be checked against the current official directions and CERT-In FAQs. A cyber insurance policy does not replace statutory or regulatory reporting duties.",
      },
      {
        heading: "What information may be requested during underwriting?",
        body: "Depending on the insurer, questions may cover annual revenue, business activities, types and volume of data, payment processing, cloud and supplier dependencies, security controls, previous incidents, backup and recovery practices, requested limits and existing insurance. Provide accurate information through a verified and appropriate channel.",
      },
    ]}
    faqs={[
      {
        question: "What does cyber liability insurance cover?",
        answer: "Depending on the policy, it may cover specified first-party incident costs and third-party liabilities arising from covered cyber events. Examples may include forensic response, legal support, notification costs, data restoration, business interruption or privacy claims. The actual policy wording controls.",
      },
      {
        question: "Does cyber insurance always cover ransomware?",
        answer: "No. Cyber extortion and ransomware treatment varies by insurer and policy. Check the insuring clause, exclusions, sanctions wording, security conditions, sub-limits and any requirements for consent before incurring costs or responding to a demand.",
      },
      {
        question: "Does cyber insurance cover business interruption?",
        answer: "Some policies provide business interruption cover for specified events, subject to a defined trigger, waiting period, indemnity period, calculation method and limit. Dependent-system or supplier outages may require separate wording.",
      },
      {
        question: "Can a small business in India consider cyber insurance?",
        answer: "Yes, a small business can assess whether the financial impact of a cyber incident justifies exploring cover. The relevant factors include its reliance on digital systems, sensitive data, payment processes, suppliers and recovery capability—not just employee count.",
      },
      {
        question: "Does buying cyber insurance make a business CERT-In compliant?",
        answer: "No. Insurance does not itself satisfy incident reporting, record-keeping or other legal obligations. Organisations should determine which current CERT-In directions and other requirements apply to them and maintain their own response process.",
      },
      {
        question: "What should a business check before comparing cyber policies?",
        answer: "Compare covered events, first-party and third-party sections, incident-response arrangements, ransomware and social-engineering wording, interruption triggers and waiting periods, sub-limits, exclusions, security conditions, notification duties and consent requirements.",
      },
    ]}
    sources={[
      {
        label: "CERT-In Directions under section 70B of the Information Technology Act (28 April 2022)",
        href: "https://www.cert-in.org.in/PDF/CERT-In_Directions_70B_28.04.2022.pdf",
        note: "Official directions covering specified cyber incidents and entities, including reporting and operational requirements.",
      },
      {
        label: "CERT-In FAQs on the Cyber Security Directions (May 2022)",
        href: "https://www.cert-in.org.in/PDF/FAQs_on_CyberSecurityDirections_May2022.pdf",
        note: "Official clarifications on the directions; check CERT-In for any later updates.",
      },
    ]}
    related={[
      { href: "/insurance/directors-officers", label: "Directors and Officers Insurance" },
      { href: "/insurance/key-person", label: "Key Person Insurance" },
      { href: "/resources", label: "Business Insurance Resource Centre" },
    ]}
  />;
}
