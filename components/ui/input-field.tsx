import { Colors, Fonts, Radius } from "@/constants/theme";
import React, { useState } from "react";
import {
    StyleSheet,
    Text,
    TextInput,
    View,
    type TextInputProps,
} from "react-native";

type InputFieldProps = {
  label?: string;
  error?: string;
} & TextInputProps;

export function InputField({ label, error, style, ...rest }: InputFieldProps) {
  const [isFocused, setIsFocused] = useState(false);

  // Tentukan warna border: error > focus > default
  const borderColor = error
    ? Colors.light.destructive
    : isFocused
      ? Colors.light.primary
      : Colors.light.border;

  return (
    <View style={styles.wrapper}>
      {label && <Text style={styles.label}>{label}</Text>}

      <TextInput
        style={[
          styles.input,
          { borderColor, borderWidth: isFocused ? 2 : 1 },
          style,
        ]}
        placeholderTextColor={Colors.light.mutedForeground}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        {...rest}
      />

      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 16,
  },
  label: {
    fontFamily: Fonts.body,
    fontSize: 14,
    fontWeight: "600",
    color: Colors.light.text,
    marginBottom: 6,
  },
  input: {
    height: 48,
    borderRadius: Radius.full, // pill shape sesuai design system
    paddingHorizontal: 20,
    backgroundColor: "rgba(255,255,255,0.5)", // bg-white/50 dari design system
    fontFamily: Fonts.body,
    fontSize: 14,
    color: Colors.light.text,
  },
  errorText: {
    fontFamily: Fonts.body,
    fontSize: 12,
    color: Colors.light.destructive,
    marginTop: 4,
    marginLeft: 8,
  },
});
