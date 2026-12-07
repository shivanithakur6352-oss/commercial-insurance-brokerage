import { useState } from "react";
import { Text, Pressable, View } from "react-native";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { api, saveSession, User } from "../lib/api";
import { Button, ErrorText, Field, Page, S, C } from "../components/ui";

export default function Register() {
  const [f, setF] = useState({ name: "", email: "", password: "", companyName: "", phone: "" });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const set = (k: keyof typeof f, v: string) => setF(p => ({ ...p, [k]: v }));

  async function submit() {
    if (!f.name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim()) || f.password.length < 8) {
      setError("Name, valid email and password of at least 8 characters are required.");
      return;
    }
    setBusy(true); setError("");
    try {
      const r = await api<{ token: string; user: User }>("/auth/register", undefined, {
        method: "POST",
        body: JSON.stringify({ ...f, name: f.name.trim(), email: f.email.trim().toLowerCase() }),
      });
      await saveSession(r.token, r.user);
      router.replace("/(tabs)/dashboard");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Registration failed.");
    } finally { setBusy(false); }
  }

  return (
    <Page contentContainerStyle={{ paddingTop: 22 }}>
      <Pressable onPress={() => router.replace("/welcome")} style={{ flexDirection: "row", alignItems: "center", marginBottom: 20 }}>
        <Ionicons name="arrow-back" size={20} color={C.navy} />
        <Text style={{ color: C.navy, fontWeight: "700", marginLeft: 8 }}>Back</Text>
      </Pressable>
      <View style={{ flexDirection: "row", alignItems: "center", marginBottom: 19 }}>
        <View style={{ width: 48, height: 48, borderRadius: 15, backgroundColor: C.navy, alignItems: "center", justifyContent: "center", marginRight: 12 }}>
          <Ionicons name="person-add" size={24} color="#FFFFFF" />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={{ color: C.blue, fontSize: 10, fontWeight: "900", letterSpacing: 1.6 }}>GET STARTED</Text>
          <Text style={[S.title, { fontSize: 25, marginTop: 3 }]}>Create your account</Text>
        </View>
      </View>
      <Text style={S.subtitle}>Set up your customer profile to submit and track business insurance enquiries.</Text>
      <View style={{ backgroundColor: C.white, borderWidth: 1, borderColor: C.border, borderRadius: 20, padding: 17 }}>
        <Field label="Full name *" value={f.name} onChangeText={v => set("name", v)} placeholder="Your full name" autoCapitalize="words" />
        <Field label="Work email *" value={f.email} onChangeText={v => set("email", v)} autoCapitalize="none" keyboardType="email-address" placeholder="name@company.com" />
        <Field label="Password * (minimum 8 characters)" value={f.password} onChangeText={v => set("password", v)} secureTextEntry placeholder="Create a password" />
        <Field label="Company name" value={f.companyName} onChangeText={v => set("companyName", v)} placeholder="Your organisation" />
        <Field label="Phone number" value={f.phone} onChangeText={v => set("phone", v)} keyboardType="phone-pad" placeholder="Contact number" />
        <ErrorText>{error}</ErrorText>
        <Button title="CREATE CUSTOMER ACCOUNT" onPress={submit} busy={busy} />
      </View>
      <Pressable onPress={() => router.replace("/login")} style={{ paddingVertical: 18 }}>
        <Text style={S.link}>Already registered? Sign in</Text>
      </Pressable>
      <Text style={[S.muted, { textAlign: "center", fontSize: 11 }]}>Broker and admin access is assigned by an administrator.</Text>
    </Page>
  );
}
