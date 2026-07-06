import { Button } from "@/components/ui/button";
import { InputField } from "@/components/ui/input-field";
import { ProductCard } from "@/components/ui/product-card";
import { Colors, Fonts, Radius } from "@/constants/theme";
import { fetchProducts } from "@/lib/api/products";
import type { Product } from "@/types/product";
import { useRouter } from "expo-router";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  StyleSheet,
  Text,
  View,
} from "react-native";

type Status = "loading" | "success" | "error";

export default function HomeScreen() {
  const [products, setProducts] = useState<Product[]>([]);
  const [status, setStatus] = useState<Status>("loading");
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const router = useRouter();

  const loadProducts = useCallback(async () => {
    try {
      setStatus("loading");
      const data = await fetchProducts();
      setProducts(data);
      setStatus("success");
    } catch (err) {
      setStatus("error");
    }
  }, []);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  async function handleRefresh() {
    setRefreshing(true);
    await loadProducts();
    setRefreshing(false);
  }

  // Daftar kategori unik, diambil otomatis dari data produk yang sudah di-fetch
  const categories = useMemo(() => {
    const unique = new Set(products.map((p) => p.category));
    return Array.from(unique);
  }, [products]);

  // Filtering murni di JavaScript, tidak fetch ulang ke internet
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch = product.title
        .toLowerCase()
        .includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory
        ? product.category === selectedCategory
        : true;
      return matchesSearch && matchesCategory;
    });
  }, [products, searchQuery, selectedCategory]);

  if (status === "loading") {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color={Colors.light.primary} />
        <Text style={styles.statusText}>Memuat produk...</Text>
      </View>
    );
  }

  if (status === "error") {
    return (
      <View style={styles.centered}>
        <Text style={styles.statusText}>
          Gagal memuat produk. Cek koneksi internet kamu.
        </Text>
        <Button title="Coba Lagi" onPress={loadProducts} size="sm" />
      </View>
    );
  }

  return (
    <FlatList
      data={filteredProducts}
      keyExtractor={(item) => item.id.toString()}
      numColumns={2}
      contentContainerStyle={styles.listContent}
      columnWrapperStyle={styles.row}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={handleRefresh}
          colors={[Colors.light.primary]}
        />
      }
      ListHeaderComponent={
        <View>
          <Text style={styles.header}>Katalog KampusMarket</Text>

          <InputField
            placeholder="Cari produk..."
            value={searchQuery}
            onChangeText={setSearchQuery}
          />

          <FlatList
            data={["Semua", ...categories]}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item) => item}
            contentContainerStyle={styles.categoryList}
            renderItem={({ item }) => {
              const isActive =
                item === "Semua"
                  ? selectedCategory === null
                  : selectedCategory === item;
              return (
                <Text
                  onPress={() =>
                    setSelectedCategory(item === "Semua" ? null : item)
                  }
                  style={[
                    styles.categoryChip,
                    isActive && styles.categoryChipActive,
                  ]}
                >
                  {item}
                </Text>
              );
            }}
          />

          {filteredProducts.length === 0 && (
            <Text style={styles.emptyText}>Produk tidak ditemukan.</Text>
          )}
        </View>
      }
      renderItem={({ item, index }) => (
        <ProductCard
          product={item}
          index={index}
          onPress={() => router.push(`/product/${item.id}`)}
        />
      )}
    />
  );
}

const styles = StyleSheet.create({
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
  listContent: {
    backgroundColor: Colors.light.background,
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 24,
  },
  row: { justifyContent: "space-between" },
  header: {
    fontFamily: Fonts.heading,
    fontSize: 24,
    fontWeight: "700",
    color: Colors.light.text,
    marginBottom: 16,
    marginTop: 8,
  },
  categoryList: { gap: 8, paddingVertical: 12 },
  categoryChip: {
    fontFamily: Fonts.body,
    fontSize: 13,
    color: Colors.light.mutedForeground,
    backgroundColor: Colors.light.muted,
    borderRadius: Radius.full,
    paddingHorizontal: 16,
    paddingVertical: 8,
    textTransform: "capitalize",
  },
  categoryChipActive: {
    backgroundColor: Colors.light.primary,
    color: Colors.light.primaryForeground,
    fontWeight: "700",
  },
  emptyText: {
    fontFamily: Fonts.body,
    color: Colors.light.mutedForeground,
    textAlign: "center",
    marginTop: 32,
  },
});
