import type { Metadata } from "next";
import ServicePage from "../ServicePage";

const description =
  "Understand Directors and Officers insurance, common management liability exposures, policy considerations and questions businesses should ask in India.";

export const metadata: Metadata = {
  title: "Directors and Officers (D&O) Insurance: Business Guide",
  description,
  alternates: { canonical: "/insurance/directors-officers" },
  openGraph: {
    type: "article",
    title: "Directors and Officers (D&O) Insurance: Business Guide | CoverBridge",
    description,
    url: "/insurance/directors-officers",
  },
  twitter: {
    card: "summary",
    title: "Directors and Officers (D&O) Insurance: Business Guide | CoverBridge",
    description,
  },
};

export default function DirectorsOfficersPage() {
  return <ServicePage
    eyebrow="BUSINESS INSURANCE GUIDE"
    title="Directors and Officers (D&O) Insurance"
    canonicalPath="/insurance/directors-officers"
    intro="Directors and Officers insurance is designed to respond to certain claims alleging wrongful acts by directors and officers in their managerial capacity. The actual protection depends on the policy wording, insured persons, limits, exclusions and applicable law."
    sections={[
      { heading: "What is D&O insurance?", body: "D&O insurance is a form of management liability insurance. Depending on the policy, it may provide cover for eligible defence costs, settlements or other covered loss arising from claims against insured directors and officers. It is not a blanket guarantee against every business or management risk." },
      { heading: "Who may consider D&O cover?", body: "Companies with boards, founders serving as directors, private companies, startups and other organisations may assess whether management liability protection is appropriate. Suitability depends on the organisation's activities, governance, ownership, contracts and risk profile." },
      { heading: "What should a business review?", body: "Before considering a policy, review the wording and understand how the insurer defines a claim, wrongful act, insured person and loss.", bullets: ["Policy limits and any sub-limits", "Exclusions, retentions and deductibles", "Claims-made wording and applicable reporting requirements", "Prior and pending litigation provisions", "Territorial scope and any conduct or regulatory exclusions"] },
      { heading: "Information commonly considered during an enquiry", body: "An insurer or authorised intermediary may request details about the organisation, its directors, operations, financial position, governance practices, prior claims and requested limits. The exact proposal requirements vary." },
    ]}
    faqs={[
      { question: "Does D&O insurance protect a company against every lawsuit?", answer: "No. Cover is subject to the policy's insuring clauses, definitions, exclusions, conditions, limits and applicable law. Some claims and circumstances may not be covered." },
      { question: "Can a startup consider D&O insurance?", answer: "A startup may assess D&O cover based on its board structure, investors, operations and exposure to management-related claims. An insurer or qualified adviser can assess the specific risk." },
      { question: "Does D&O insurance cover intentional fraud?", answer: "Policies commonly contain conduct-related exclusions, but wording and the effect of final adjudication provisions vary. Review the actual policy and obtain qualified advice." },
      { question: "What determines the premium?", answer: "Insurers may consider factors such as industry, revenue, funding, claims history, governance, requested limits and policy terms. There is no universal fixed premium." },
    ]}
    related={[
      { href: "/insurance/cyber-liability", label: "Cyber Liability Insurance" },
      { href: "/insurance/key-person", label: "Key Person Insurance" },
    ]}
  />;
}
