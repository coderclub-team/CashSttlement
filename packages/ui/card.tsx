import React from "react";
import { View, Text, ViewProps, StyleProp, ViewStyle } from "react-native";
import { TOKENS } from "../theme/tokens";

type CardProps = ViewProps & {
  title?: string;
  children?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
};

export function Card({ title, children, style, ...props }: CardProps) {
  return (
    <View
      style={[
        {
          padding: 12,
          borderRadius: 10,
          backgroundColor: TOKENS.semantic.surface.light,
          shadowColor: TOKENS.colors.black,
          shadowOffset: { width: 0, height: 1 },
          shadowOpacity: 0.1,
          shadowRadius: 2,
        },
        style,
      ]}
      {...props}
    >
      {title ? <Text style={{ fontWeight: "700", marginBottom: 8 }}>{title}</Text> : null}
      {children}
    </View>
  );
}
