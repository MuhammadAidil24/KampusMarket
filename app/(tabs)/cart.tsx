import { Colors, Fonts, Radius } from "@/constants/theme";
import { useCart } from "@/context/cart-context";
import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { FlatList, Image, StyleSheet, Text, View } from "react-native";

export default function CartScreen() {
  const { items, removeItem } = useCart();
  const router = useRouter();

  if (items.length === 0) {
    return (
      <View style={styles.centered}>
        <Feather
          name="shopping-cart"
          size={48}
          color={Colors.light.mutedForeground}
        />
        <Text style={styles.emptyText}>Keranjang kamu masih kosong.</Text>
        <Text style={styles.emptySubtext}>
          Yuk mulai jelajahi katalog produk!
        </Text>
      </View>
    );
  }

  return (
    <FlatList
      data={items}
      keyExtractor={(item) => item.id.toString()}
      contentContainerStyle={styles.listContent}
      ListHeaderComponent={
        <Text style={styles.header}>Keranjang Saya ({items.length})</Text>
      }
      renderItem={({ item }) => (
        <View style={styles.card}>
          <Image source={{ uri: item.thumbnail }} style={styles.image} />

          <View style={styles.info}>
            <Text
              style={styles.title}
              numberOfLines={2}
              onPress={() => router.push(`/product/${item.id}`)}
            >
              {item.title}
            </Text>
            <Text style={styles.price}>${item.price.toFixed(2)}</Text>
          </View>

          <Feather
            name="trash-2"
            size={20}
            color={Colors.light.destructive}
            onPress={() => removeItem(item.id)}
            style={styles.deleteIcon}
          />
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
    backgroundColor: Colors.light.background,
    paddingHorizontal: 24,
  },
  emptyText: {
    fontFamily: Fonts.body,
    fontWeight: "700",
    fontSize: 16,
    color: Colors.light.text,
  },
  emptySubtext: {
    fontFamily: Fonts.body,
    fontSize: 13,
    color: Colors.light.mutedForeground,
  },
  listContent: { backgroundColor: Colors.light.background, padding: 16 },
  header: {
    fontFamily: Fonts.heading,
    fontSize: 22,
    fontWeight: "700",
    color: Colors.light.text,
    marginBottom: 16,
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.light.cardBackground,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Colors.light.border,
    padding: 12,
    marginBottom: 12,
    gap: 12,
  },
  image: {
    width: 60,
    height: 60,
    borderRadius: Radius.sm,
    backgroundColor: Colors.light.muted,
  },
  info: { flex: 1, gap: 4 },
  title: {
    fontFamily: Fonts.body,
    fontSize: 14,
    fontWeight: "600",
    color: Colors.light.text,
  },
  price: {
    fontFamily: Fonts.heading,
    fontSize: 15,
    fontWeight: "700",
    color: Colors.light.primary,
  },
  deleteIcon: { padding: 8 },
});
