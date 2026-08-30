import React from "react";
import { View, Text, Pressable } from "react-native";
import { TOKENS } from "../theme/tokens";

export function Sheet({ children, onClose } : { children?: React.ReactNode; onClose?: () => void }) {
  return (
    <View style={{ position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: TOKENS.semantic.surface.light, borderTopLeftRadius: 12, borderTopRightRadius: 12, padding: 12 }}>
      {children}
      {onClose ? (<Pressable onPress={onClose}><Text style={{ color: TOKENS.colors.brandTeal, marginTop:8 }}>Close</Text></Pressable>) : null}
    </View>
  );
}
