import { useState } from "react";
import { Text, Pressable, View } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { api } from "../lib/api";
import { Button, ErrorText, Field, Page, S, C } from "../components/ui";

type Role = "customer" | "broker" | "admin";
const roleTitles: Record<Role, string> = { customer: "Customer", broker: "Broker", admin: "Admin" };

export default function Login() {
  const params = useLocalSearchParams<{ role?: string }>();
  const role = (["customer", "broker", "admin"].includes(params.role || "") ? params.role : "customer") as Role;
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function submit() {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) || !password) {
      setError("Enter your registered email address and password.");
      return;
    }
    setBusy(true); setError("");
    try {
      const r = await api<{ requiresOtp: boolean; email?: string; message?: string }>("/auth/login", undefined, {
        method: "POST",
        body: JSON.stringify({ email: email.trim().toLowerCase(), password }),
      });
      if (r.requiresOtp) router.push({ pathname: "/verify-login", params: { email: r.email || email.trim().toLowerCase(), role } });
      else setError("Unexpected response from sign-in service.");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Unable to sign in.");
    } finally { setBusy(false); }
  }

  return (
    <Page contentContainerStyle={{ paddingTop: 25 }}>
      <Pressable onPress={() => router.replace("/welcome")} style={{ flexDirection: "row", alignItems: "center", marginBottom: 24 }}>
        <Ionicons name="arrow-back" size={20} color={C.navy} />
        <Text style={{ color: C.navy, fontWeight: "700", marginLeft: 8 }}>All portals</Text>
      </Pressable>
      <View style={{ alignItems: "center", marginBottom: 24 }}>
        <View style={{ width: 66, height: 66, borderRadius: 21, backgroundColor: C.navy, alignItems: "center", justifyContent: "center", marginBottom: 14 }}>
          <Ionicons name="shield-checkmark" size={37} color="#FFFFFF" />
        </View>
        <Text style={{ color: C.blue, fontSize: 10, fontWeight: "900", letterSpacing: 2 }}>{role.toUpperCase()} PORTAL</Text>
        <Text style={[S.title, { fontSize: 29, marginTop: 7, textAlign: "center" }]}>{roleTitles[role]} Login</Text>
        <Text style={[S.subtitle, { textAlign: "center", marginTop: 5 }]}>Secure access to your dedicated {role} workspace.</Text>
      </View>
      <View style={{ backgroundColor: C.white, borderWidth: 1, borderColor: C.border, borderRadius: 20, padding: 18 }}>
        <Field label="Email address" value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" placeholder="name@company.com" />
        <Field label="Password" value={password} onChangeText={setPassword} secureTextEntry placeholder="Enter your password" />
        <Pressable onPress={() => router.push("/forgot-password")} style={{ alignSelf: "flex-end", paddingVertical: 8 }}>
          <Text style={{ color: C.blue, fontWeight: "800", fontSize: 12 }}>Forgot password?</Text>
        </Pressable>
        <ErrorText>{error}</ErrorText>
        <Button title="SIGN IN" onPress={submit} busy={busy} />
      </View>
      {role === "customer" && <Pressable onPress={() => router.push("/register")} style={{ paddingVertical: 18 }}>
        <Text style={S.link}>Don't have an account? Create one</Text>
      </Pressable>}
      <View style={{ flexDirection: "row", justifyContent: "center", alignItems: "center", gap: 6 }}>
        <Ionicons name="lock-closed" size={13} color={C.muted} />
        <Text style={[S.muted, { fontSize: 11 }]}>Sign-in includes email OTP verification.</Text>
      </View>
    </Page>
  );
}
