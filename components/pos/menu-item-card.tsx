import { View, Text, Pressable } from "react-native";
import { MenuItem } from "@/types/menu";

interface MenuItemCardProps {
  item: MenuItem;
  onAdd?: (item: MenuItem) => void;
}

export function MenuItemCard({ item, onAdd }: MenuItemCardProps) {
  return (
    <Pressable
      onPress={() => onAdd?.(item)}
      className="flex-row items-center justify-between py-3 border-b border-border"
    >
      <View className="flex-1">
        <Text className="text-foreground font-medium">{item.name}</Text>
        <Text className="text-muted-foreground text-sm">
          ₹{item.price}
        </Text>
      </View>
      <Pressable className="bg-primary px-4 py-2 rounded-xl">
        <Text className="text-primary-foreground font-semibold text-sm">
          Add
        </Text>
      </Pressable>
    </Pressable>
  );
}
