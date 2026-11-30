import { useState } from "react";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { Pressable, Text, View } from "react-native";
import * as SecureStore from "expo-secure-store";
import { Button, Page, S, C } from "../components/ui";

const slides = [
  {
    eyebrow: "WELCOME TO COVERBRIDGE",
    title: "Protect your business.\nMove forward.",
    body: "Explore commercial insurance options with broker support, all from one simple mobile experience.",
    icon: "shield-checkmark" as const,
    chips: ["Business-first", "Broker supported"],
  },
  {
    eyebrow: "COVER THAT FITS",
    title: "Find the right\nprotection.",
    body: "Raise enquiries for Directors & Officers, Cyber Liability and Key-Person insurance in a few simple steps.",
    icon: "briefcase" as const,
    chips: ["D&O", "Cyber", "Key-Person"],
  },
  {
    eyebrow: "STAY IN CONTROL",
    title: "Your insurance journey,\nin one place.",
    body: "Follow enquiry progress, review quotations and stay connected with your broker from your phone.",
    icon: "analytics" as const,
    chips: ["Track enquiries", "View quotations"],
  },
];

const ONBOARDING_KEY = "coverbridge_onboarding_complete";

export default function Onboarding() {
  const [active, setActive] = useState(0);
  const current = slides[active];

  async function finish() {
    await SecureStore.setItemAsync(ONBOARDING_KEY, "true");
    router.replace("/welcome");
  }

  function next() {
    if (active === slides.length - 1) {
      void finish();
    } else {
      setActive((value) => value + 1);
    }
  }

  return (
    <Page contentContainerStyle={{ flexGrow: 1, paddingTop: 20, paddingBottom: 30 }}>
      <View style={[S.row, { marginBottom: 24 }]}>
        <View>
          <Text style={{ color: C.blue, fontSize: 12, fontWeight: "900", letterSpacing: 2 }}>COVERBRIDGE</Text>
          <Text style={{ color: C.muted, fontSize: 11, marginTop: 3 }}>COMMERCIAL INSURANCE</Text>
        </View>
        <Pressable onPress={() => void finish()} accessibilityRole="button">
          <Text style={{ color: C.muted, fontSize: 14, fontWeight: "700", padding: 8 }}>Skip</Text>
        </Pressable>
      </View>

      <View style={{ flex: 1, justifyContent: "center" }}>
        <View style={{ minHeight: 300, borderRadius: 28, backgroundColor: C.navy, padding: 22, overflow: "hidden", justifyContent: "space-between" }}>
          <View style={{ position: "absolute", width: 230, height: 230, borderRadius: 115, backgroundColor: "#1E3E70", right: -85, top: -75 }} />
          <View style={{ position: "absolute", width: 150, height: 150, borderRadius: 75, borderWidth: 1, borderColor: "#46618C", right: -35, bottom: -65 }} />
          <View style={{ alignSelf: "flex-start", backgroundColor: "#294878", borderRadius: 22, paddingHorizontal: 12, paddingVertical: 7 }}>
            <Text style={{ color: "#D7E4FF", fontSize: 10, fontWeight: "800", letterSpacing: 1.2 }}>{current.eyebrow}</Text>
          </View>
          <View style={{ alignItems: "center", paddingVertical: 22 }}>
            <View style={{ width: 118, height: 118, borderRadius: 34, backgroundColor: "#EAF0FF", alignItems: "center", justifyContent: "center", transform: [{ rotate: "-7deg" }] }}>
              <Ionicons name={current.icon} size={62} color={C.blue} />
            </View>
            <View style={{ flexDirection: "row", gap: 7, marginTop: 19, flexWrap: "wrap", justifyContent: "center" }}>
              {current.chips.map((chip) => (
                <View key={chip} style={{ backgroundColor: "#294878", borderColor: "#58739C", borderWidth: 1, borderRadius: 18, paddingHorizontal: 10, paddingVertical: 7 }}>
                  <Text style={{ color: "#FFFFFF", fontSize: 10, fontWeight: "700" }}>{chip}</Text>
                </View>
              ))}
            </View>
          </View>
          <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
            <Text style={{ color: "#AFC5E8", fontSize: 11, fontWeight: "700" }}>COVERBRIDGE MOBILE</Text>
            <Text style={{ color: "#AFC5E8", fontSize: 11 }}>{active + 1} / {slides.length}</Text>
          </View>
        </View>

        <Text style={[S.title, { fontSize: 30, lineHeight: 37, marginTop: 28 }]}>{current.title}</Text>
        <Text style={{ color: C.muted, fontSize: 15, lineHeight: 24, marginTop: 9 }}>{current.body}</Text>
      </View>

      <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, marginTop: 22, marginBottom: 12 }}>
        {slides.map((slide, index) => (
          <Pressable key={slide.eyebrow} onPress={() => setActive(index)} accessibilityRole="button" accessibilityLabel={`Go to introduction ${index + 1}`} style={{ padding: 4 }}>
            <View style={{ width: index === active ? 25 : 8, height: 8, borderRadius: 5, backgroundColor: index === active ? C.blue : "#C9D3E2" }} />
          </Pressable>
        ))}
      </View>
      <Button title={active === slides.length - 1 ? "GET STARTED" : "CONTINUE"} onPress={next} />
      <Text style={{ color: C.muted, fontSize: 11, textAlign: "center", marginTop: 14 }}>A clearer way to manage your business insurance enquiries.</Text>
    </Page>
  );
}
