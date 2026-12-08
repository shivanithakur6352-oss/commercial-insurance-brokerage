import { useState } from "react";
import { Text, View, Pressable } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { api, saveSession, User } from "../lib/api";
import { Button, ErrorText, Field, Page, S, C } from "../components/ui";

type Role = "customer" | "broker" | "admin";
export default function VerifyLogin() {
  const { email, role } = useLocalSearchParams<{ email: string; role: Role }>();
  const [otp, setOtp] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function verify() {
    if (!/^\d{6}$/.test(otp)) { setError("Enter the 6-digit verification code."); return; }
    setBusy(true); setError("");
    try {
      const r = await api<{ token: string; user: User }>("/auth/verify-login-otp", undefined, {
        method: "POST", body: JSON.stringify({ email, otp }),
      });
      if (r.user.role !== role) throw new Error(`This account is not registered as ${role}. Please choose the correct portal.`);
      await saveSession(r.token, r.user);
      router.replace("/(tabs)/dashboard");
    } catch (e) {
      setError(e instanceof Error ? e.message : "OTP verification failed.");
    } finally { setBusy(false); }
  }

  return (
    <Page contentContainerStyle={{ paddingTop: 35 }}>
      <Pressable onPress={() => router.replace({ pathname: "/login", params: { role: role || "customer" } })} style={{ flexDirection: "row", alignItems: "center", marginBottom: 35 }}>
        <Ionicons name="arrow-back" size={20} color={C.navy} />
        <Text style={{ color: C.navy, fontWeight: "700", marginLeft: 8 }}>Back to sign in</Text>
      </Pressable>
      <View style={{ alignItems: "center", marginBottom: 28 }}>
        <View style={{ width: 82, height: 82, borderRadius: 27, backgroundColor: "#EAF0FF", alignItems: "center", justifyContent: "center", marginBottom: 20 }}>
          <Ionicons name="mail-open" size={43} color={C.blue} />
        </View>
        <Text style={{ color: C.blue, fontSize: 10, fontWeight: "900", letterSpacing: 2 }}>ONE MORE STEP</Text>
        <Text style={[S.title, { fontSize: 28, textAlign: "center", marginTop: 8 }]}>Verify your email</Text>
        <Text style={[S.subtitle, { textAlign: "center", marginTop: 8 }]}>Enter the 6-digit sign-in code sent to{"\n"}<Text style={{ color: C.navy, fontWeight: "800" }}>{email}</Text></Text>
      </View>
      <View style={{ backgroundColor: C.white, borderWidth: 1, borderColor: C.border, borderRadius: 20, padding: 18 }}>
        <Field label="6-digit verification code" value={otp} onChangeText={v => setOtp(v.replace(/\D/g, "").slice(0, 6))} keyboardType="number-pad" maxLength={6} placeholder="• • • • • •" />
        <ErrorText>{error}</ErrorText>
        <Button title="VERIFY & SIGN IN" onPress={verify} busy={busy} />
      </View>
    </Page>
  );
}
