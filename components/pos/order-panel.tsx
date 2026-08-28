import { View, Text, Pressable } from "react-native";
import { OrderItem } from "@/types/order";

interface OrderPanelProps {
  items: OrderItem[];
  onRemoveItem?: (itemId: string) => void;
  onCancelItem?: (itemId: string) => void;
}

export function OrderPanel({ items, onRemoveItem, onCancelItem }: OrderPanelProps) {
  if (items.length === 0) {
    return (
      <View className="bg-card border border-border rounded-2xl p-4 flex-1">
        <Text className="text-muted-foreground text-center py-8">
          No items yet. Select items from the menu below.
        </Text>
      </View>
    );
  }

  return (
    <View className="bg-card border border-border rounded-2xl p-4 flex-1">
      <Text className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">
        Order Items
      </Text>
      {items.map((item) => (
        <View
          key={item.id}
          className="flex-row items-center justify-between py-3 border-b border-border"
        >
          <View className="flex-1">
            <Text className="text-foreground font-medium">{item.name}</Text>
            <Text className="text-muted-foreground text-sm">
              ₹{item.price} × {item.quantity}
            </Text>
          </View>
          <View className="flex-row items-center gap-2">
            <Text className="text-foreground font-medium">
              ₹{item.price * item.quantity}
            </Text>
            {item.status === "ACTIVE" && onCancelItem && (
              <Pressable
                onPress={() => onCancelItem(item.id)}
                className="bg-destructive/10 px-2 py-1 rounded-lg"
              >
                <Text className="text-destructive text-xs">Cancel</Text>
              </Pressable>
            )}
          </View>
        </View>
      ))}
    </View>
  );
}
