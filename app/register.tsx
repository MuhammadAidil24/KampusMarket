import { Button } from "@/components/ui/button";
import { InputField } from "@/components/ui/input-field";
import { Colors, Fonts } from "@/constants/theme";
import { useAuth } from "@/context/auth-context";
import { isValidEmail, isValidName, isValidPassword } from "@/utils/validation";
import { Link, useRouter } from "expo-router";
import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";

export default function RegisterScreen() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [nameError, setNameError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const router = useRouter();

  function validate(): boolean {
    let isValid = true;

    if (!isValidName(name)) {
      setNameError("Nama minimal 3 karakter");
      isValid = false;
    } else {
      setNameError("");
    }

    if (!email.trim()) {
      setEmailError("Email wajib diisi");
      isValid = false;
    } else if (!isValidEmail(email)) {
      setEmailError("Format email tidak valid");
      isValid = false;
    } else {
      setEmailError("");
    }

    if (!isValidPassword(password)) {
      setPasswordError("Password minimal 8 karakter");
      isValid = false;
    } else {
      setPasswordError("");
    }

    return isValid;
  }

  async function handleRegister() {
    if (!validate()) return;

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      // Simulasi akun baru (DummyJSON tidak punya endpoint register sungguhan)
      login({
        id: Date.now(),
        username: name,
        email,
        firstName: name,
        lastName: "",
        image: "https://dummyjson.com/icon/user/128",
      });
      router.replace("/(tabs)/home");
    }, 500);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Daftar Akun</Text>
      <Text style={styles.subtitle}>Gabung dengan KampusMarket</Text>

      <InputField
        label="Nama Lengkap"
        placeholder="Nama kamu"
        value={name}
        onChangeText={setName}
        error={nameError}
      />
      <InputField
        label="Email"
        placeholder="nama@email.com"
        keyboardType="email-address"
        autoCapitalize="none"
        value={email}
        onChangeText={setEmail}
        error={emailError}
      />
      <InputField
        label="Password"
        placeholder="Minimal 8 karakter"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        error={passwordError}
      />

      <Button title="Daftar" onPress={handleRegister} loading={loading} />

      <Link href="/login" style={styles.linkText}>
        Sudah punya akun? <Text style={styles.linkBold}>Masuk di sini</Text>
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
  linkText: {
    fontFamily: Fonts.body,
    fontSize: 13,
    color: Colors.light.mutedForeground,
    textAlign: "center",
    marginTop: 20,
  },
  linkBold: {
    color: Colors.light.primary,
    fontWeight: "700",
  },
});
