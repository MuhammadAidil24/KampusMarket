import { Colors, Fonts, Radius, Shadows } from "@/constants/theme";
import React from "react";
import {
    ActivityIndicator,
    Pressable,
    StyleSheet,
    Text,
    type PressableProps,
} from "react-native";

type Variant = "primary" | "outline" | "ghost";
type Size = "sm" | "default" | "lg";

type ButtonProps = {
  title: string;
  onPress: () => void;
  variant?: Variant;
  size?: Size;
  loading?: boolean;
  disabled?: boolean;
} & Omit<PressableProps, "style" | "onPress">;

export function Button({
  title,
  onPress,
  variant = "primary",
  size = "default",
  loading = false,
  disabled = false,
  ...rest
}: ButtonProps) {
  const isDisabled = disabled || loading;

  return (
    <Pressable
      onPress={onPress}
      disabled={isDisabled}
      style={({ pressed }) => [
        styles.base,
        sizeStyles[size],
        variantStyles[variant].container,
        isDisabled && styles.disabled,
        // efek "active:scale-95" — sedikit mengecil & pudar saat ditekan
        pressed &&
          !isDisabled && { transform: [{ scale: 0.96 }], opacity: 0.9 },
      ]}
      {...rest}
    >
      {loading ? (
        <ActivityIndicator color={variantStyles[variant].text.color} />
      ) : (
        <Text style={[styles.text, variantStyles[variant].text]}>{title}</Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: Radius.full, // pill shape, sesuai design system
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
  },
  text: {
    fontFamily: Fonts.body,
    fontWeight: "700",
    fontSize: 16,
  },
  disabled: {
    opacity: 0.5,
  },
});

const sizeStyles: Record<Size, object> = {
  sm: { height: 40, paddingHorizontal: 24 },
  default: { height: 48, paddingHorizontal: 32, ...Shadows.soft },
  lg: { height: 56, paddingHorizontal: 40, ...Shadows.soft },
};

const variantStyles: Record<
  Variant,
  { container: object; text: { color: string } }
> = {
  primary: {
    container: { backgroundColor: Colors.light.primary },
    text: { color: Colors.light.primaryForeground },
  },
  outline: {
    container: {
      backgroundColor: "transparent",
      borderWidth: 2,
      borderColor: Colors.light.secondary,
    },
    text: { color: Colors.light.secondary },
  },
  ghost: {
    container: { backgroundColor: "transparent" },
    text: { color: Colors.light.primary },
  },
};
