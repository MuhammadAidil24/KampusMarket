import { Button } from "@/components/ui/button";
import { InputField } from "@/components/ui/input-field";
import { Colors, Fonts } from "@/constants/theme";
import { useAuth } from "@/context/auth-context";
import { loginRequest } from "@/lib/api/auth";
import { Link, useRouter } from "expo-router";
import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";

export default function LoginScreen() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [usernameError, setUsernameError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [apiError, setApiError] = useState("");
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const router = useRouter();

  function validate(): boolean {
    let isValid = true;
    if (!username.trim()) {
      setUsernameError("Username wajib diisi");
      isValid = false;
    } else {
      setUsernameError("");
    }
    if (!password) {
      setPasswordError("Password wajib diisi");
      isValid = false;
    } else {
      setPasswordError("");
    }
    return isValid;
  }

  async function handleLogin() {
    setApiError("");
    if (!validate()) return;

    setLoading(true);
    try {
      const user = await loginRequest({ username, password });
      login(user);
      router.replace("/(tabs)/home");
    } catch (err) {
      setApiError("Username/password salah. Coba: emilys / emilyspass");
    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>KampusMarket</Text>
      <Text style={styles.subtitle}>Masuk untuk mulai belanja</Text>

      <InputField
        label="Username"
        placeholder="contoh: emilys"
        autoCapitalize="none"
        value={username}
        onChangeText={setUsername}
        error={usernameError}
      />
      <InputField
        label="Password"
        placeholder="••••••••"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        error={passwordError}
      />

      {apiError ? <Text style={styles.apiError}>{apiError}</Text> : null}

      <Button title="Masuk" onPress={handleLogin} loading={loading} />

      <Link href="/register" style={styles.linkText}>
        Belum punya akun? <Text style={styles.linkBold}>Daftar di sini</Text>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 24,
    backgroundColor: Colors.light.background,
  },
  title: {
    fontFamily: Fonts.heading,
    fontSize: 32,
    fontWeight: "700",
    color: Colors.light.primary,
    marginBottom: 4,
  },
  subtitle: {
    fontFamily: Fonts.body,
    fontSize: 14,
    color: Colors.light.mutedForeground,
    marginBottom: 32,
  },
  apiError: {
    fontFamily: Fonts.body,
    color: Colors.light.destructive,
    fontSize: 13,
    textAlign: "center",
    marginBottom: 12,
  },
  linkText: {
    fontFamily: Fonts.body,
    fontSize: 13,
    color: Colors.light.mutedForeground,
    textAlign: "center",
    marginTop: 20,
  },
  linkBold: { color: Colors.light.primary, fontWeight: "700" },
});
