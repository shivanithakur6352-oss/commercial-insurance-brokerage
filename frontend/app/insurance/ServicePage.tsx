import Link from "next/link";

type FAQ = { question: string; answer: string };
type Source = { label: string; href: string; note: string };

type Props = {
  eyebrow: string;
  title: string;
  intro: string;
  canonicalPath: string;
  sections: { heading: string; body: string; bullets?: string[] }[];
  faqs: FAQ[];
  related: { href: string; label: string }[];
  sources?: Source[];
};

export default function ServicePage({
  eyebrow,
  title,
  intro,
  canonicalPath,
  sections,
  faqs,
  related,
  sources = [],
}: Props) {
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ||
    "https://commercial-insurance-brokerage.vercel.app";
  const pageUrl = new URL(canonicalPath, siteUrl).toString();

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "CoverBridge",
            item: siteUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: title,
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: title,
        description: intro,
        isPartOf: { "@id": `${siteUrl}/#website` },
        inLanguage: "en-IN",
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <main style={{ maxWidth: 960, margin: "0 auto", padding: "48px 24px", color: "#17243a", lineHeight: 1.7 }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <nav aria-label="Breadcrumb" style={{ marginBottom: 28, fontSize: 14 }}>
        <Link href="/">CoverBridge</Link> / <span aria-current="page">{title}</span>
      </nav>
      <header style={{ maxWidth: 780, marginBottom: 42 }}>
        <p style={{ color: "#2457d6", fontWeight: 700, letterSpacing: 1.5, fontSize: 12 }}>{eyebrow}</p>
        <h1 style={{ fontSize: "clamp(34px, 5vw, 52px)", lineHeight: 1.12, margin: "12px 0 18px" }}>{title}</h1>
        <p style={{ fontSize: 18, color: "#59677c" }}>{intro}</p>
        <p style={{ fontSize: 13, color: "#68758a", marginTop: 18 }}>
          General educational information only. Insurance availability, terms, exclusions and eligibility depend on the insurer and the wording of the policy.
        </p>
      </header>

      {sections.map((section, index) => (
        <section key={section.heading} aria-labelledby={`section-${index}`} style={{ margin: "34px 0" }}>
          <h2 id={`section-${index}`} style={{ fontSize: 25, marginBottom: 10 }}>{section.heading}</h2>
          <p>{section.body}</p>
          {section.bullets && (
            <ul style={{ paddingLeft: 24 }}>
              {section.bullets.map((item) => <li key={item}>{item}</li>)}
            </ul>
          )}
        </section>
      ))}

      {sources.length > 0 && (
        <section aria-labelledby="official-sources" style={{ margin: "42px 0" }}>
          <h2 id="official-sources" style={{ fontSize: 25 }}>Official sources and further reading</h2>
          <p>Use these primary sources to check the relevant regulatory or policyholder context. They do not replace the wording of an individual insurance policy.</p>
          <ul style={{ paddingLeft: 24 }}>
            {sources.map((source) => (
              <li key={source.href} style={{ marginBottom: 12 }}>
                <a href={source.href} target="_blank" rel="noopener noreferrer">{source.label}</a>
                <span> — {source.note}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section aria-labelledby="frequently-asked-questions" style={{ margin: "42px 0" }}>
        <h2 id="frequently-asked-questions" style={{ fontSize: 25 }}>Frequently asked questions</h2>
        {faqs.map((faq) => (
          <details key={faq.question} style={{ padding: "16px 0", borderBottom: "1px solid #e2e8f0" }}>
            <summary style={{ cursor: "pointer", fontWeight: 700 }}>{faq.question}</summary>
            <p style={{ color: "#59677c", marginBottom: 0 }}>{faq.answer}</p>
          </details>
        ))}
      </section>

      <section aria-labelledby="enquiry-heading" style={{ background: "#f4f7fc", padding: 24, borderRadius: 14, margin: "42px 0" }}>
        <h2 id="enquiry-heading" style={{ fontSize: 23 }}>Explore the topic further</h2>
        <p>Use these educational guides to prepare questions for an appropriately authorised insurance intermediary. CoverBridge does not arrange, recommend, sell or place insurance.</p>
        <Link href="/resources" style={{ display: "inline-block", background: "#2457d6", color: "#fff", padding: "12px 18px", borderRadius: 9, textDecoration: "none", fontWeight: 700 }}>
          Visit the resource centre
        </Link>
      </section>

      <section aria-labelledby="related-topics">
        <h2 id="related-topics" style={{ fontSize: 22 }}>Related topics</h2>
        <ul>{related.map((item) => <li key={item.href}><Link href={item.href}>{item.label}</Link></li>)}</ul>
      </section>
      <footer style={{ borderTop: "1px solid #e2e8f0", marginTop: 48, paddingTop: 20, color: "#68758a", fontSize: 13 }}>
        CoverBridge is an information and technology platform, not an insurer or licensed insurance intermediary. It does not arrange, recommend, sell or place insurance. Verify insurer and intermediary authorisation independently before proceeding.
      </footer>
    </main>
  );
}
