import { Button } from "@/components/ui/button";
import { Colors, Fonts, Radius, Shadows } from "@/constants/theme";
import { fetchProductById } from "@/lib/api/products";
import type { Product } from "@/types/product";
import { Feather } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { useCart } from "@/context/cart-context";

type Status = "loading" | "success" | "error";

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  const { addItem, isInCart } = useCart();

  const [product, setProduct] = useState<Product | null>(null);
  const [status, setStatus] = useState<Status>("loading");

  useEffect(() => {
    async function load() {
      try {
        setStatus("loading");
        const data = await fetchProductById(Number(id));
        setProduct(data);
        setStatus("success");
      } catch (err) {
        setStatus("error");
      }
    }
    load();
  }, [id]);

  if (status === "loading") {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color={Colors.light.primary} />
        <Text style={styles.statusText}>Memuat detail produk...</Text>
      </View>
    );
  }

  if (status === "error" || !product) {
    return (
      <View style={styles.centered}>
        <Text style={styles.statusText}>Gagal memuat produk ini.</Text>
        <Button
          title="Kembali"
          variant="outline"
          onPress={() => router.back()}
        />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Rotated image frame — sentuhan "handcrafted" dari design system */}
      <View style={styles.imageFrame}>
        <Image
          source={{ uri: product.thumbnail }}
          style={styles.image}
          resizeMode="cover"
        />
      </View>

      <View style={styles.categoryTag}>
        <Text style={styles.categoryText}>{product.category}</Text>
      </View>

      <Text style={styles.title}>{product.title}</Text>

      <View style={styles.row}>
        <Text style={styles.price}>${product.price.toFixed(2)}</Text>
        <View style={styles.ratingBadge}>
          <Feather name="star" size={14} color={Colors.light.secondary} />
          <Text style={styles.ratingText}>{product.rating.toFixed(1)}</Text>
        </View>
      </View>

      <View style={styles.divider} />

      <Text style={styles.sectionLabel}>Deskripsi</Text>
      <Text style={styles.description}>{product.description}</Text>

      <View style={styles.actionRow}>
        <Button
          title={
            isInCart(product.id)
              ? "✓ Sudah di Keranjang"
              : "Tambah ke Keranjang"
          }
          onPress={() => addItem(product)}
          disabled={isInCart(product.id)}
        />
        <Button title="Chat Penjual" variant="outline" onPress={() => {}} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 16,
    backgroundColor: Colors.light.background,
    paddingHorizontal: 24,
  },
  statusText: {
    fontFamily: Fonts.body,
    color: Colors.light.mutedForeground,
    textAlign: "center",
  },

  imageFrame: {
    alignSelf: "center",
    backgroundColor: "#FFFFFF",
    padding: 8,
    borderRadius: Radius.md,
    transform: [{ rotate: "-2deg" }], // efek "handcrafted photo"
    marginBottom: 24,
    marginTop: 12,
    ...Shadows.float,
  },
  image: {
    width: 220,
    height: 220,
    borderRadius: Radius.sm,
    backgroundColor: Colors.light.muted,
  },

  categoryTag: {
    alignSelf: "flex-start",
    backgroundColor: Colors.light.accent,
    borderRadius: Radius.full,
    paddingHorizontal: 12,
    paddingVertical: 4,
    marginBottom: 8,
  },
  categoryText: {
    fontFamily: Fonts.body,
    fontSize: 12,
    color: Colors.light.accentForeground,
    textTransform: "capitalize",
  },
  title: {
    fontFamily: Fonts.heading,
    fontSize: 22,
    fontWeight: "700",
    color: Colors.light.text,
    marginBottom: 12,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  price: {
    fontFamily: Fonts.heading,
    fontSize: 26,
    fontWeight: "700",
    color: Colors.light.primary,
  },
  ratingBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: Colors.light.muted,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: Radius.full,
  },
  ratingText: {
    fontFamily: Fonts.body,
    fontSize: 13,
    color: Colors.light.mutedForeground,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.light.border,
    marginBottom: 16,
  },
  sectionLabel: {
    fontFamily: Fonts.body,
    fontWeight: "700",
    fontSize: 14,
    color: Colors.light.text,
    marginBottom: 6,
  },
  description: {
    fontFamily: Fonts.body,
    fontSize: 14,
    color: Colors.light.mutedForeground,
    lineHeight: 20,
    marginBottom: 24,
  },
  actionRow: {
    gap: 12,
  },
});
