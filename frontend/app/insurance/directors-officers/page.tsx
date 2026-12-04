import type { Metadata } from "next";
import ServicePage from "../ServicePage";

const description =
  "A practical India-focused guide to Directors and Officers (D&O) insurance, insured persons, management liability, claims-made terms, exclusions and policy questions.";

export const metadata: Metadata = {
  title: "D&O Insurance in India: Directors & Officers Guide",
  description,
  alternates: { canonical: "/insurance/directors-officers" },
  openGraph: {
    type: "article",
    title: "D&O Insurance in India: Directors & Officers Guide | CoverBridge",
    description,
    url: "/insurance/directors-officers",
  },
  twitter: {
    card: "summary",
    title: "D&O Insurance in India: Directors & Officers Guide | CoverBridge",
    description,
  },
};

export default function DirectorsOfficersPage() {
  return <ServicePage
    eyebrow="BUSINESS INSURANCE GUIDE · INDIA"
    title="Directors and Officers (D&O) Insurance"
    canonicalPath="/insurance/directors-officers"
    intro="Directors and Officers (D&O) insurance is a type of management liability cover designed to respond to specified claims alleging wrongful acts by insured people in their roles as directors or officers. The people insured, covered loss, defence-cost treatment, exclusions and limits are determined by the individual policy wording."
    sections={[
      {
        heading: "What is D&O insurance?",
        body: "D&O insurance may protect eligible directors and officers against certain personal financial consequences of management-related claims. Depending on the policy structure, it may also reimburse the organisation where it has lawfully indemnified an insured person, or provide a defined form of entity cover. These protections are not automatic: the insuring clauses, definitions, exclusions and applicable law control.",
      },
      {
        heading: "Who may be insured under a D&O policy?",
        body: "The policy may define insured persons to include some combination of current, past or future directors and officers, and in some cases other specified individuals. Do not assume that every employee, adviser, subsidiary, founder or board member is automatically covered. Check the policy's definition of insured person and its treatment of subsidiaries, outside directorships and newly acquired entities.",
      },
      {
        heading: "What management-liability situations should a business understand?",
        body: "Depending on the allegations and policy wording, D&O claims can involve decisions about governance, disclosures, employment practices, regulatory matters, creditors or shareholders. A claim's subject matter alone does not establish coverage. The policy's definitions, exclusions, conduct provisions and applicable law must be reviewed.",
      },
      {
        heading: "Important D&O policy terms to compare",
        body: "A D&O policy is not defined by its product name alone. Review the full wording, schedule and endorsements, including:",
        bullets: [
          "Insuring clauses and whether individual, company-reimbursement or entity cover is included",
          "Policy limit, sub-limits, defence-cost treatment and allocation provisions",
          "Retention or deductible and who must pay it",
          "Claims-made and reported wording, notification deadlines and any retroactive date",
          "Prior and pending litigation, conduct, bodily injury, property damage and other exclusions",
          "Territorial and jurisdictional scope, run-off cover and changes in control",
        ],
      },
      {
        heading: "What information may be relevant when assessing D&O exposure?",
        body: "A business may need to organise information about its legal structure, board composition, ownership and funding, industry, financial position, governance processes, subsidiaries, past or pending claims and requested limits. The questions and documents required vary by insurer and product. Do not send confidential board or claim material through an unverified channel.",
      },
      {
        heading: "Questions to ask when reviewing D&O wording",
        body: "Ask who is insured, what counts as a claim and a wrongful act, when defence costs are advanced, how multiple insureds share a limit, what circumstances must be notified, and how the policy treats investigations, settlements and conduct exclusions. Obtain answers against the actual wording rather than relying on a summary or product label.",
      },
    ]}
    faqs={[
      {
        question: "What does D&O insurance cover?",
        answer: "Depending on the policy, D&O insurance may cover specified defence costs, settlements or other covered loss arising from claims alleging wrongful acts by insured directors and officers. Coverage is subject to the policy's insuring clauses, definitions, exclusions, limits, conditions and applicable law.",
      },
      {
        question: "Does D&O insurance cover every lawsuit against a director?",
        answer: "No. A lawsuit is not automatically covered because a director is named. The claim must fall within the policy's coverage grant and satisfy its conditions; exclusions, retentions, limits and reporting requirements also apply.",
      },
      {
        question: "Are startup founders and independent directors covered?",
        answer: "They may be covered if they fall within the policy's definition of insured person and the relevant role and entity are included. Confirm the wording rather than assuming coverage from a job title.",
      },
      {
        question: "What does claims-made and reported mean?",
        answer: "Many D&O policies use claims-made and reported wording. In broad terms, the timing of when a claim is first made against an insured and when it is notified to the insurer can affect coverage. Check the exact trigger, reporting period, retroactive date and any extended reporting provisions in the policy.",
      },
      {
        question: "Does D&O insurance cover fraud or deliberate misconduct?",
        answer: "Policies commonly contain conduct-related exclusions, but the wording and any final-adjudication or severability provisions vary. The outcome depends on the specific facts, policy and applicable law; obtain qualified advice.",
      },
      {
        question: "How is a D&O insurance premium determined?",
        answer: "Insurers may consider factors such as industry, company size and financial position, ownership and funding, governance, claims history, requested limits, coverage extensions and policy terms. There is no universal premium or reliable price estimate without underwriting.",
      },
      {
        question: "Is D&O insurance mandatory for every Indian company?",
        answer: "Do not assume that it is universally mandatory. Any requirement can depend on the organisation's legal structure, sector, contracts and applicable rules. Obtain advice on the company's specific circumstances.",
      },
    ]}
    sources={[
      {
        label: "IRDAI (Protection of Policyholders' Interests, Operations and Allied Matters of Insurers) Regulations, 2024",
        href: "https://www.financialservices.gov.in/sites/default/files/Act-Policies/2026-01/IRDAI--Protection-of--Policyholder-s-Interests--operations-and-allied-matters-of-insurers--Regulations--2024-01.pdf",
        note: "Official regulatory text on insurer policy wording and customer information; it is not a D&O product guide.",
      },
    ]}
    related={[
      { href: "/insurance/cyber-liability", label: "Cyber Liability Insurance" },
      { href: "/insurance/key-person", label: "Key Person Insurance" },
      { href: "/resources", label: "Business Insurance Resource Centre" },
    ]}
  />;
}
