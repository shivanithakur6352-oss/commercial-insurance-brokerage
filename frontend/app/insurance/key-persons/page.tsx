import { redirect } from "next/navigation";

// Backward-compatible alias for the canonical singular route in the sitemap.
export default function KeyPersonsAliasPage(): never {
  redirect("/insurance/key-person");
}
