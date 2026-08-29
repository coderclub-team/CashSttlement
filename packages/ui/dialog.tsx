import React from "react";
import { Modal, View, Text, Pressable } from "react-native";
import { TOKENS } from "../theme/tokens";

export function Dialog({ visible, onClose, title, children } : { visible: boolean; onClose: () => void; title?: string; children?: React.ReactNode }) {
  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={{ flex:1, justifyContent:'center', alignItems:'center', backgroundColor: 'rgba(0,0,0,0.4)' }}>
        <View style={{ width: '90%', backgroundColor: TOKENS.semantic.surface.light, padding: 16, borderRadius: 12 }}>
          {title ? <Text style={{ fontWeight: '700', marginBottom: 8 }}>{title}</Text> : null}
          {children}
          <Pressable onPress={onClose} style={{ marginTop: 12, alignSelf: 'flex-end' }}>
            <Text style={{ color: TOKENS.colors.brandTeal, fontWeight: '600' }}>Close</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}
