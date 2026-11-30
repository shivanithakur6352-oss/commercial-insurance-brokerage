import { Redirect } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, View } from "react-native";
import * as SecureStore from "expo-secure-store";
import { readSession } from "../lib/api";

export default function Index() {
  const [destination, setDestination] = useState<"/onboarding" | "/welcome" | "/(tabs)/dashboard" | null>(null);

  useEffect(() => {
    Promise.all([
      readSession(),
      SecureStore.getItemAsync("coverbridge_onboarding_complete"),
    ])
      .then(([session, onboardingComplete]) => {
        if (session) setDestination("/(tabs)/dashboard");
        else setDestination(onboardingComplete === "true" ? "/welcome" : "/onboarding");
      })
      .catch(() => setDestination("/onboarding"));
  }, []);

  if (!destination) {
    return <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}><ActivityIndicator size="large" color="#2457D6" /></View>;
  }

  return <Redirect href={destination} />;
}
