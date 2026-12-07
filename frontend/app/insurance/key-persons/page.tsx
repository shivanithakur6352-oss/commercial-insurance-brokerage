import { permanentRedirect } from "next/navigation";

// Permanently consolidate the legacy plural URL onto the canonical singular URL.
export default function KeyPersonsAliasPage(): never {
  permanentRedirect("/insurance/key-person");
}
