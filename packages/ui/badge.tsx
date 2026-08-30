import React from "react";
import { View, Text, ViewProps } from "react-native";
import { COLORS } from "../theme/colors";

export function Badge({ children, ...props }: ViewProps & { children: React.ReactNode }) {
  return (
    <View style={{ paddingHorizontal: 8, paddingVertical: 4, backgroundColor: COLORS.brandMaroon, borderRadius: 999 }} {...props}>
      <Text style={{ color: "#fff", fontWeight: "600" }}>{children}</Text>
    </View>
  );
}
