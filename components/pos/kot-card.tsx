import { View, Text, Pressable } from "react-native";
import { KOT } from "@/types/order";

interface KOTCardProps {
  kot: KOT;
  onPress?: () => void;
}

const STATUS_COLORS: Record<string, string> = {
  SENT: "bg-yellow-500",
  IN_PROGRESS: "bg-blue-500",
  COMPLETED: "bg-emerald-500",
};

export function KOTCard({ kot, onPress }: KOTCardProps) {
  return (
    <Pressable
      onPress={onPress}
      className="bg-card border border-border rounded-2xl p-4 mb-3 active:scale-[0.98]"
    >
      <View className="flex-row items-center justify-between mb-3">
        <View className="flex-row items-center gap-2">
          <Text className="text-lg font-bold text-foreground">
            KOT #{kot.id}
          </Text>
          <View className={`px-2 py-0.5 rounded-full ${STATUS_COLORS[kot.status]}`}>
            <Text className="text-white text-xs font-medium">
              {kot.status}
            </Text>
          </View>
        </View>
        <Text className="text-muted-foreground text-sm">
          T{kot.tableNumber}
        </Text>
      </View>
      {kot.items.map((item, idx) => (
        <View key={idx} className="flex-row items-center justify-between py-1">
          <Text className="text-foreground">
            {item.quantity} × {item.name}
          </Text>
          <Text className="text-xs text-muted-foreground">{item.action}</Text>
        </View>
      ))}
    </Pressable>
  );
}
