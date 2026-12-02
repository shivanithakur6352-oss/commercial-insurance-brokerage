import Link from "next/link";

type FAQ = { question: string; answer: string };

type Props = {
  eyebrow: string;
  title: string;
  intro: string;
  sections: { heading: string; body: string; bullets?: string[] }[];
  faqs: FAQ[];
  related: { href: string; label: string }[];
};

export default function ServicePage({
  eyebrow,
  title,
  intro,
  sections,
  faqs,
  related,
}: Props) {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://commercial-insurance-brokerage.vercel.app";
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "CoverBridge", item: siteUrl },
      { "@type": "ListItem", position: 2, name: title },
    ],
  };

  return (
    <main style={{ maxWidth: 960, margin: "0 auto", padding: "48px 24px", color: "#17243a", lineHeight: 1.7 }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema).replace(/</g, "\\u003c"),
        }}
      />
      <nav aria-label="Breadcrumb" style={{ marginBottom: 28, fontSize: 14 }}>
        <Link href="/">CoverBridge</Link> / <span>{title}</span>
      </nav>
      <header style={{ maxWidth: 780, marginBottom: 42 }}>
        <p style={{ color: "#2457d6", fontWeight: 700, letterSpacing: 1.5, fontSize: 12 }}>{eyebrow}</p>
        <h1 style={{ fontSize: "clamp(34px, 5vw, 52px)", lineHeight: 1.12, margin: "12px 0 18px" }}>{title}</h1>
        <p style={{ fontSize: 18, color: "#59677c" }}>{intro}</p>
        <p style={{ fontSize: 13, color: "#68758a", marginTop: 18 }}>
          General educational information only. Insurance availability, terms, exclusions and eligibility depend on the insurer and the wording of the policy.
        </p>
      </header>

      {sections.map((section) => (
        <section key={section.heading} style={{ margin: "34px 0" }}>
          <h2 style={{ fontSize: 25, marginBottom: 10 }}>{section.heading}</h2>
          <p>{section.body}</p>
          {section.bullets && (
            <ul style={{ paddingLeft: 24 }}>
              {section.bullets.map((item) => <li key={item}>{item}</li>)}
            </ul>
          )}
        </section>
      ))}

      <section style={{ margin: "42px 0" }}>
        <h2 style={{ fontSize: 25 }}>Frequently asked questions</h2>
        {faqs.map((faq) => (
          <details key={faq.question} style={{ padding: "16px 0", borderBottom: "1px solid #e2e8f0" }}>
            <summary style={{ cursor: "pointer", fontWeight: 700 }}>{faq.question}</summary>
            <p style={{ color: "#59677c", marginBottom: 0 }}>{faq.answer}</p>
          </details>
        ))}
      </section>

      <section style={{ background: "#f4f7fc", padding: 24, borderRadius: 14, margin: "42px 0" }}>
        <h2 style={{ fontSize: 23 }}>Explore your business insurance requirements</h2>
        <p>Use CoverBridge to submit your requirements for follow-up. Submission does not create insurance cover or guarantee a quotation.</p>
        <Link href="/" style={{ display: "inline-block", background: "#2457d6", color: "#fff", padding: "12px 18px", borderRadius: 9, textDecoration: "none", fontWeight: 700 }}>
          Visit CoverBridge
        </Link>
      </section>

      <section>
        <h2 style={{ fontSize: 22 }}>Related topics</h2>
        <ul>{related.map((item) => <li key={item.href}><Link href={item.href}>{item.label}</Link></li>)}</ul>
      </section>
      <footer style={{ borderTop: "1px solid #e2e8f0", marginTop: 48, paddingTop: 20, color: "#68758a", fontSize: 13 }}>
        CoverBridge provides an enquiry and information platform. It is not a policy document, insurer, or confirmation of insurance intermediary authorisation. Verify any intermediary and insurer credentials independently before purchasing insurance.
      </footer>
    </main>
  );
}
