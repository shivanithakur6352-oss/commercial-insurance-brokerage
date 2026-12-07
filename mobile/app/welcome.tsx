import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { Pressable, Text, View } from "react-native";
import { Button, Page, S, C } from "../components/ui";

const features = [
  { icon: "shield-checkmark" as const, title: "Business-first protection", detail: "Explore cover for the risks that matter to your company." },
  { icon: "chatbubbles" as const, title: "Broker-guided support", detail: "Keep your requirements and broker conversations together." },
  { icon: "document-text" as const, title: "Clear progress tracking", detail: "Follow enquiries and review quotations from your phone." },
];

export default function Welcome() {
  return (
    <Page contentContainerStyle={{ paddingTop: 24, paddingBottom: 34 }}>
      <View style={{ flexDirection: "row", alignItems: "center", marginBottom: 24 }}>
        <View style={{ width: 46, height: 46, borderRadius: 15, backgroundColor: C.navy, alignItems: "center", justifyContent: "center", marginRight: 12 }}>
          <Ionicons name="shield-checkmark" size={27} color="#FFFFFF" />
        </View>
        <View>
          <Text style={{ color: C.navy, fontSize: 21, fontWeight: "900", letterSpacing: -0.5 }}>CoverBridge</Text>
          <Text style={{ color: C.muted, fontSize: 10, fontWeight: "800", letterSpacing: 1.5, marginTop: 2 }}>COMMERCIAL INSURANCE</Text>
        </View>
      </View>

      <View style={{ backgroundColor: C.navy, borderRadius: 26, padding: 23, minHeight: 285, justifyContent: "space-between", overflow: "hidden" }}>
        <View style={{ position: "absolute", width: 210, height: 210, borderRadius: 105, borderWidth: 1, borderColor: "#3C5A86", right: -78, top: -70 }} />
        <View style={{ position: "absolute", width: 150, height: 150, borderRadius: 75, backgroundColor: "#1C3B69", right: -36, bottom: -70 }} />
        <View style={{ alignSelf: "flex-start", backgroundColor: "#294878", paddingHorizontal: 11, paddingVertical: 7, borderRadius: 20 }}>
          <Text style={{ color: "#DCE8FF", fontSize: 10, fontWeight: "900", letterSpacing: 1.2 }}>YOUR BUSINESS. BETTER PROTECTED.</Text>
        </View>
        <View style={{ alignItems: "center", paddingVertical: 18 }}>
          <View style={{ width: 106, height: 106, borderRadius: 32, backgroundColor: "#EAF0FF", alignItems: "center", justifyContent: "center", transform: [{ rotate: "-6deg" }] }}>
            <Ionicons name="shield-checkmark" size={65} color={C.blue} />
          </View>
          <View style={{ flexDirection: "row", gap: 7, marginTop: 18, flexWrap: "wrap", justifyContent: "center" }}>
            {["D&O", "CYBER", "KEY-PERSON"].map(tag => <View key={tag} style={{ borderWidth: 1, borderColor: "#58739C", backgroundColor: "#294878", borderRadius: 18, paddingHorizontal: 10, paddingVertical: 6 }}><Text style={{ color: "#FFFFFF", fontSize: 10, fontWeight: "800" }}>{tag}</Text></View>)}
          </View>
        </View>
        <Text style={{ color: "#BFD0EF", fontSize: 11, fontWeight: "700" }}>COMMERCIAL INSURANCE, SIMPLIFIED</Text>
      </View>

      <Text style={[S.title, { fontSize: 30, lineHeight: 37, marginTop: 25 }]}>Protect your business.{"\n"}Focus on growth.</Text>
      <Text style={{ color: C.muted, fontSize: 14, lineHeight: 22, marginTop: 7, marginBottom: 17 }}>A simple mobile space to raise insurance enquiries, connect with your broker and keep track of quotations.</Text>

      {features.map((feature) => (
        <View key={feature.title} style={{ flexDirection: "row", alignItems: "center", backgroundColor: C.white, borderRadius: 15, borderWidth: 1, borderColor: C.border, padding: 13, marginBottom: 9 }}>
          <View style={{ width: 42, height: 42, borderRadius: 13, backgroundColor: "#EAF0FF", alignItems: "center", justifyContent: "center", marginRight: 12 }}>
            <Ionicons name={feature.icon} size={21} color={C.blue} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={{ color: C.navy, fontSize: 13, fontWeight: "800" }}>{feature.title}</Text>
            <Text style={{ color: C.muted, fontSize: 11, lineHeight: 16, marginTop: 3 }}>{feature.detail}</Text>
          </View>
        </View>
      ))}

      <Button title="GET STARTED" onPress={() => router.push("/login")} />
      <Pressable onPress={() => router.push("/register")} style={{ paddingVertical: 13 }}>
        <Text style={S.link}>New to CoverBridge? Create an account</Text>
      </Pressable>
      <Text style={[S.muted, { textAlign: "center", fontSize: 11 }]}>Broker and admin access is provided by your organisation.</Text>
    </Page>
  );
}
