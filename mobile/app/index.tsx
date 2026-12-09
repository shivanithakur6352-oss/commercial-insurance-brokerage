import { Redirect } from "expo-router";

// Show the introduction on every fresh app launch.
export default function Index() {
  return <Redirect href="/onboarding" />;
}
