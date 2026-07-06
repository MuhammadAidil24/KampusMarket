import { Button } from "@/components/ui/button";
import { Colors, Fonts } from "@/constants/theme";
import { useAuth } from "@/context/auth-context";
import { useRouter } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

export default function ProfileScreen() {
  const { logout } = useAuth();
  const router = useRouter();

  function handleLogout() {
    logout();
    router.replace("/login");
  }

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Profil — segera diisi</Text>
      <Button title="Keluar" variant="outline" onPress={handleLogout} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 16,
    backgroundColor: Colors.light.background,
  },
  text: {
    fontFamily: Fonts.body,
    color: Colors.light.text,
    textAlign: "center",
    paddingHorizontal: 24,
  },
});
