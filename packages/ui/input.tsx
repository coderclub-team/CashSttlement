import React from "react";
import { TextInput, TextInputProps, StyleProp, ViewStyle } from "react-native";
import { TOKENS } from "../theme/tokens";

export function Input(props: TextInputProps & { style?: StyleProp<ViewStyle> }) {
  return (
    <TextInput
      placeholderTextColor={TOKENS.semantic.text.light}
      style={[{ padding: 10, borderRadius: 8, backgroundColor: TOKENS.semantic.surface.light, color: TOKENS.semantic.text.light }, props.style]}
      {...props}
    />
  );
}
