import React from "react";
import { Pressable, Text, PressableProps, StyleProp, ViewStyle, TextStyle } from "react-native";
import { COLORS } from "../theme/colors";

type ButtonProps = PressableProps & {
  children: React.ReactNode;
  intent?: "primary" | "ghost" | "danger";
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
};

export function Button({ children, intent = "primary", style, textStyle, ...props }: ButtonProps) {
  const backgroundColor =
    intent === "primary" ? COLORS.brandYellow : intent === "danger" ? COLORS.brandRed : "transparent";
  const color = intent === "primary" ? "#000" : COLORS.brandTeal;

  return (
    <Pressable
      accessibilityRole="button"
      style={[{ padding: 10, borderRadius: 8, alignItems: "center", justifyContent: "center", backgroundColor }, style]}
      {...props}
    >
      <Text style={[{ color, fontWeight: "600" }, textStyle]}>{children}</Text>
    </Pressable>
  );
}
