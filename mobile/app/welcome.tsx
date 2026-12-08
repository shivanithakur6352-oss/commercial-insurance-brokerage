import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { Pressable, Text, View } from "react-native";
import { Page, S, C } from "../components/ui";

const portals = [
  { role: "customer", title: "Customer Login", detail: "Access enquiries and quotations", icon: "person" as const },
  { role: "broker", title: "Broker Login", detail: "Manage customer enquiries and quotes", icon: "briefcase" as const },
  { role: "admin", title: "Admin Login", detail: "Access administration workspace", icon: "settings" as const },
];

export default function Welcome() {
  return (
    <Page contentContainerStyle={{ paddingTop: 24, paddingBottom: 32 }}>
      <View style={{ flexDirection: "row", alignItems: "center", marginBottom: 25 }}>
        <View style={{ width: 46, height: 46, borderRadius: 15, backgroundColor: C.navy, alignItems: "center", justifyContent: "center", marginRight: 12 }}>
          <Ionicons name="shield-checkmark" size={27} color="#FFFFFF" />
        </View>
        <View>
          <Text style={{ color: C.navy, fontSize: 21, fontWeight: "900" }}>CoverBridge</Text>
          <Text style={{ color: C.muted, fontSize: 10, fontWeight: "800", letterSpacing: 1.5, marginTop: 2 }}>COMMERCIAL INSURANCE</Text>
        </View>
      </View>
      <View style={{ backgroundColor: C.navy, borderRadius: 25, padding: 23, minHeight: 220, justifyContent: "center", alignItems: "center", overflow: "hidden" }}>
        <View style={{ position: "absolute", width: 210, height: 210, borderRadius: 105, borderWidth: 1, borderColor: "#3C5A86", right: -78, top: -70 }} />
        <Ionicons name="shield-checkmark" size={78} color="#EAF0FF" />
        <Text style={{ color: "#FFFFFF", fontSize: 24, fontWeight: "900", marginTop: 15, textAlign: "center" }}>Protect your business.</Text>
        <Text style={{ color: "#BFD0EF", fontSize: 14, marginTop: 5 }}>Focus on growth.</Text>
        <Text style={{ color: "#DCE8FF", fontSize: 10, fontWeight: "800", letterSpacing: 1.2, marginTop: 20 }}>D&O  •  CYBER  •  KEY-PERSON</Text>
      </View>
      <Text style={[S.title, { fontSize: 25, marginTop: 25 }]}>Choose Your Portal</Text>
      <Text style={{ color: C.muted, fontSize: 13, lineHeight: 20, marginTop: 5, marginBottom: 13 }}>Sign in using the same portal options available on the CoverBridge website.</Text>
      {portals.map((portal) => (
        <Pressable key={portal.role} onPress={() => router.push({ pathname: "/login", params: { role: portal.role } })} style={{ flexDirection: "row", alignItems: "center", backgroundColor: C.white, borderWidth: 1, borderColor: C.border, borderRadius: 16, padding: 15, marginBottom: 10 }}>
          <View style={{ width: 43, height: 43, borderRadius: 13, backgroundColor: "#EAF0FF", alignItems: "center", justifyContent: "center", marginRight: 12 }}>
            <Ionicons name={portal.icon} size={22} color={C.blue} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={{ color: C.navy, fontSize: 14, fontWeight: "800" }}>{portal.title}</Text>
            <Text style={{ color: C.muted, fontSize: 11, marginTop: 3 }}>{portal.detail}</Text>
          </View>
          <Ionicons name="chevron-forward" size={19} color={C.muted} />
        </Pressable>
      ))}
      <Pressable onPress={() => router.push("/register")} style={{ paddingVertical: 15 }}>
        <Text style={S.link}>New customer? Create an account</Text>
      </Pressable>
      <Text style={[S.muted, { textAlign: "center", fontSize: 11 }]}>Mobile onboarding is shown before this portal selection. Your account permissions remain managed by CoverBridge.</Text>
    </Page>
  );
}
