import type { Metadata } from "next";
import Link from "next/link";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://commercial-insurance-brokerage.vercel.app";

export const metadata: Metadata = {
  title: "Business Insurance Resource Centre",
  description:
    "Practical guides to Directors and Officers, cyber liability and key person insurance. Understand common risks, policy questions and business continuity considerations.",
  alternates: { canonical: "/resources" },
  openGraph: {
    type: "website",
    title: "Business Insurance Resource Centre | CoverBridge",
    description:
      "Explore practical business insurance guides for D&O, cyber liability and key person risks.",
    url: "/resources",
  },
};

const guides = [
  {
    title: "Directors and Officers (D&O) Insurance",
    href: "/insurance/directors-officers",
    summary:
      "Understand management liability, who may consider D&O cover, common policy terms and questions to review before requesting an insurance proposal.",
    questions: [
      "What types of management-related claims may a D&O policy address?",
      "Who is an insured person under the policy?",
      "How do limits, exclusions, retentions and claims-made terms work?",
    ],
  },
  {
    title: "Cyber Liability Insurance",
    href: "/insurance/cyber-liability",
    summary:
      "Learn how cyber insurance may address defined costs and liabilities following certain cyber events, and why policy wording and security controls matter.",
    questions: [
      "How are data breach response costs treated?",
      "What should a business check about ransomware and business interruption?",
      "Which security controls may insurers ask about?",
    ],
  },
  {
    title: "Key Person Insurance",
    href: "/insurance/key-person",
    summary:
      "Explore how businesses can assess financial dependency on essential people and consider insurance as one part of a wider continuity plan.",
    questions: [
      "Who could qualify as a key person?",
      "Who owns the policy and receives any benefit?",
      "How should a business estimate its financial exposure?",
    ],
  },
];

const faqs = [
  {
    question: "How should a business decide which insurance to explore?",
    answer:
      "Start by identifying the financial exposures that could materially affect the business, such as management-related claims, cyber incidents or dependence on a key individual. The appropriate product and terms depend on the business, insurer underwriting and policy wording.",
  },
  {
    question: "Does reading a guide confirm that a risk is insured?",
    answer:
      "No. These guides are general educational information. Only the issued policy wording, schedule and endorsements establish the actual terms, limits, exclusions and conditions of insurance.",
  },
  {
    question: "Does submitting an enquiry mean that insurance cover has started?",
    answer:
      "No. An enquiry is a request for follow-up and does not create cover, bind an insurer or guarantee a quotation. Cover begins only in accordance with the insurer's documented acceptance and policy terms.",
  },
];

export default function ResourcesPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${siteUrl}/resources#collection`,
    name: "CoverBridge Business Insurance Resource Centre",
    description:
      "Educational guides about D&O, cyber liability and key person insurance.",
    url: `${siteUrl}/resources`,
    isPartOf: { "@id": `${siteUrl}/#website` },
    inLanguage: "en-IN",
    mainEntity: guides.map((guide) => ({
      "@type": "Article",
      headline: guide.title,
      url: `${siteUrl}${guide.href}`,
      description: guide.summary,
    })),
  };

  const faqStructuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  return (
    <main style={{ maxWidth: 1040, margin: "0 auto", padding: "42px 24px 64px", color: "#17243a", lineHeight: 1.7 }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([structuredData, faqStructuredData]).replace(/</g, "\\u003c"),
        }}
      />
      <nav aria-label="Breadcrumb" style={{ fontSize: 14, marginBottom: 28 }}>
        <Link href="/">CoverBridge</Link> / <span aria-current="page">Resources</span>
      </nav>

      <header style={{ maxWidth: 790, marginBottom: 44 }}>
        <p style={{ color: "#2457d6", fontWeight: 700, letterSpacing: 1.5, fontSize: 12 }}>
          COVERBRIDGE RESOURCE CENTRE
        </p>
        <h1 style={{ fontSize: "clamp(36px, 5vw, 54px)", lineHeight: 1.12, margin: "12px 0 18px" }}>
          Business insurance, explained clearly
        </h1>
        <p style={{ fontSize: 18, color: "#59677c" }}>
          Explore practical guides to management liability, cyber risk and key-person dependency. Use them to prepare better questions before speaking with an insurer or appropriately authorised insurance intermediary.
        </p>
        <p style={{ fontSize: 13, color: "#68758a" }}>
          Educational information only. It is not insurance, legal, tax or financial advice and does not confirm that any risk is covered.
        </p>
      </header>

      <section aria-labelledby="guide-heading">
        <h2 id="guide-heading" style={{ fontSize: 28, marginBottom: 18 }}>Explore the guides</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 18 }}>
          {guides.map((guide) => (
            <article key={guide.href} style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 14, padding: 22 }}>
              <h3 style={{ fontSize: 20, lineHeight: 1.3, margin: "0 0 10px" }}>{guide.title}</h3>
              <p style={{ color: "#59677c", fontSize: 14 }}>{guide.summary}</p>
              <h4 style={{ fontSize: 14, marginBottom: 6 }}>Questions covered</h4>
              <ul style={{ paddingLeft: 20, color: "#59677c", fontSize: 13 }}>
                {guide.questions.map((question) => <li key={question}>{question}</li>)}
              </ul>
              <Link href={guide.href} style={{ color: "#2457d6", fontWeight: 700 }}>Read the guide →</Link>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="decision-heading" style={{ marginTop: 48 }}>
        <h2 id="decision-heading" style={{ fontSize: 26 }}>A practical way to assess business risk</h2>
        <ol style={{ paddingLeft: 24 }}>
          <li><strong>Identify critical exposures.</strong> Consider governance and management decisions, digital systems and data, and dependence on essential people.</li>
          <li><strong>Estimate the business impact.</strong> Think about potential defence or response costs, interruption, replacement costs, contractual obligations and reputation.</li>
          <li><strong>Review existing controls.</strong> Document governance processes, cybersecurity measures, backups, succession plans and incident-response procedures.</li>
          <li><strong>Compare policy wording, not just product names.</strong> Check definitions, insured events, limits, sub-limits, exclusions, deductibles, conditions and claims notification requirements.</li>
          <li><strong>Verify the provider and advice.</strong> Confirm insurer and intermediary credentials through the relevant official sources before proceeding.</li>
        </ol>
      </section>

      <section aria-labelledby="faq-heading" style={{ marginTop: 48 }}>
        <h2 id="faq-heading" style={{ fontSize: 26 }}>Frequently asked questions</h2>
        {faqs.map((faq) => (
          <details key={faq.question} style={{ padding: "15px 0", borderBottom: "1px solid #e2e8f0" }}>
            <summary style={{ cursor: "pointer", fontWeight: 700 }}>{faq.question}</summary>
            <p style={{ color: "#59677c", marginBottom: 0 }}>{faq.answer}</p>
          </details>
        ))}
      </section>

      <footer style={{ borderTop: "1px solid #e2e8f0", marginTop: 48, paddingTop: 20, color: "#68758a", fontSize: 13 }}>
        CoverBridge is an educational information and technology platform, not an insurer or licensed insurance intermediary. It does not arrange, recommend, sell or place insurance. Content is general and does not confirm cover. Verify insurer and intermediary authorisation independently.
      </footer>
    </main>
  );
}
