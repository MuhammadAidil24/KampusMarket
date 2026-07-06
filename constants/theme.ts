/**
 * KampusMarket Design Tokens — "Organic / Natural" Style
 * Base warna diambil dari design system: forest floor, clay, unbleached paper.
 */

import { Platform } from "react-native";

// Warna dasar (dipertahankan untuk kompatibilitas hook use-theme-color)
const tintColorLight = "#5D7052"; // Moss Green jadi tint utama
const tintColorDark = "#F3F4F1";

export const Colors = {
  light: {
    text: "#2C2C24", // Deep Loam / Charcoal
    background: "#FDFCF8", // Rice Paper
    tint: tintColorLight,
    icon: "#78786C", // Dried Grass
    tabIconDefault: "#78786C",
    tabIconSelected: tintColorLight,

    // Token tambahan design system
    primary: "#5D7052", // Moss Green
    primaryForeground: "#F3F4F1", // Pale Mist
    secondary: "#C18C5D", // Terracotta / Clay
    secondaryForeground: "#FFFFFF",
    accent: "#E6DCCD", // Sand / Beige
    accentForeground: "#4A4A40", // Bark
    muted: "#F0EBE5", // Stone
    mutedForeground: "#78786C", // Dried Grass
    border: "#DED8CF", // Raw Timber
    destructive: "#A85448", // Burnt Sienna
    cardBackground: "#FEFEFA",
  },
  dark: {
    // Belum dipakai untuk MVP ini, disamakan sementara dengan light
    text: "#2C2C24",
    background: "#FDFCF8",
    tint: tintColorLight,
    icon: "#78786C",
    tabIconDefault: "#78786C",
    tabIconSelected: tintColorLight,
    primary: "#5D7052",
    primaryForeground: "#F3F4F1",
    secondary: "#C18C5D",
    secondaryForeground: "#FFFFFF",
    accent: "#E6DCCD",
    accentForeground: "#4A4A40",
    muted: "#F0EBE5",
    mutedForeground: "#78786C",
    border: "#DED8CF",
    destructive: "#A85448",
    cardBackground: "#FEFEFA",
  },
};

// Radius token — pendekatan RN (angka tunggal per sudut, bukan blob CSS)
export const Radius = {
  sm: 12,
  md: 16,
  lg: 24,
  xl: 32,
  full: 999, // untuk pill/button/input bulat penuh
};

// Shadow token — style object siap pakai (React Native shadow, tidak ada blur-radius negatif seperti CSS)
export const Shadows = {
  soft: {
    shadowColor: "#5D7052",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 4, // untuk Android
  },
  float: {
    shadowColor: "#C18C5D",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 14,
    elevation: 6,
  },
};

export const Fonts = Platform.select({
  ios: {
    sans: "system-ui",
    serif: "ui-serif",
    rounded: "ui-rounded",
    mono: "ui-monospace",
    heading: "Fraunces_600SemiBold", // diisi setelah font di-load
    body: "Nunito_400Regular",
  },
  default: {
    sans: "normal",
    serif: "serif",
    rounded: "normal",
    mono: "monospace",
    heading: "Fraunces_600SemiBold",
    body: "Nunito_400Regular",
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded:
      "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
    heading: "Fraunces, serif",
    body: "Nunito, sans-serif",
  },
});
