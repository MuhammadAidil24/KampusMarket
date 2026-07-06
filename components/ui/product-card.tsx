import { Colors, Fonts, Radius, Shadows } from "@/constants/theme";
import type { Product } from "@/types/product";
import { Feather } from "@expo/vector-icons";
import React from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";

type ProductCardProps = {
  product: Product;
  onPress: () => void;
  index?: number; // posisi di grid, untuk variasi radius asimetris
};

// 3 pola radius berbeda, dipilih bergilir berdasarkan index.
// Meniru "cycle through border-radius patterns" di design system,
// tapi disederhanakan ke angka per-sudut (limitasi RN, sudah kita bahas).
const radiusPatterns = [
  {
    borderTopLeftRadius: Radius.xl,
    borderBottomRightRadius: Radius.xl,
    borderTopRightRadius: Radius.sm,
    borderBottomLeftRadius: Radius.sm,
  },
  {
    borderTopLeftRadius: Radius.sm,
    borderBottomRightRadius: Radius.sm,
    borderTopRightRadius: Radius.xl,
    borderBottomLeftRadius: Radius.xl,
  },
  { borderRadius: Radius.lg }, // pola simetris sebagai variasi ketiga
];

export function ProductCard({ product, onPress, index = 0 }: ProductCardProps) {
  const radiusStyle = radiusPatterns[index % radiusPatterns.length];

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        radiusStyle,
        pressed && { transform: [{ scale: 0.98 }] }, // efek "lift" ala hover -translate-y
      ]}
    >
      <Image
        source={{ uri: product.thumbnail }}
        style={[
          styles.image,
          {
            borderRadius: (radiusStyle as any).borderTopLeftRadius ?? Radius.lg,
          },
        ]}
        resizeMode="cover"
      />

      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={2}>
          {product.title}
        </Text>

        <View style={styles.row}>
          <Text style={styles.price}>${product.price.toFixed(2)}</Text>

          <View style={styles.ratingBadge}>
            <Feather name="star" size={12} color={Colors.light.secondary} />
            <Text style={styles.ratingText}>{product.rating.toFixed(1)}</Text>
          </View>
        </View>

        <View style={styles.categoryTag}>
          <Text style={styles.categoryText}>{product.category}</Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.light.cardBackground,
    borderWidth: 1,
    borderColor: "rgba(222,216,207,0.5)", // border-[#DED8CF]/50
    padding: 10,
    width: "48%", // supaya pas untuk 2 kolom grid
    marginBottom: 16,
    ...Shadows.soft,
  },
  image: {
    width: "100%",
    height: 120,
    backgroundColor: Colors.light.muted, // placeholder color selagi gambar loading
  },
  info: {
    marginTop: 10,
    gap: 4,
  },
  title: {
    fontFamily: Fonts.body,
    fontSize: 13,
    fontWeight: "600",
    color: Colors.light.text,
    minHeight: 34, // supaya tinggi kartu konsisten walau judul 1 atau 2 baris
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 4,
  },
  price: {
    fontFamily: Fonts.heading,
    fontSize: 16,
    fontWeight: "700",
    color: Colors.light.primary,
  },
  ratingBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
  },
  ratingText: {
    fontFamily: Fonts.body,
    fontSize: 12,
    color: Colors.light.mutedForeground,
  },
  categoryTag: {
    alignSelf: "flex-start",
    backgroundColor: Colors.light.accent,
    borderRadius: Radius.full,
    paddingHorizontal: 10,
    paddingVertical: 3,
    marginTop: 4,
  },
  categoryText: {
    fontFamily: Fonts.body,
    fontSize: 10,
    color: Colors.light.accentForeground,
    textTransform: "capitalize",
  },
});
