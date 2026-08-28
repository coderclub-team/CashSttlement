import { View, Text, Pressable } from "react-native";
import { useRouter } from "expo-router";
import { Area } from "@/types/table";

interface TableGridProps {
  areas: Area[];
}

const STATUS_COLORS: Record<string, string> = {
  AVAILABLE: "bg-emerald-500",
  OCCUPIED: "bg-red-500",
  RESERVED: "bg-yellow-500",
  HELD: "bg-blue-500",
};

export function TableGrid({ areas }: TableGridProps) {
  const router = useRouter();

  return (
    <View className="flex-1 p-4">
      {areas.map((area) => (
        <View key={area.id} className="mb-6">
          <Text className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">
            {area.name}
          </Text>
          <View className="flex-row flex-wrap gap-3">
            {area.tables.map((table) => (
              <Pressable
                key={table.id}
                onPress={() => router.push(`/pos/order/${table.id}`)}
                className="w-[calc(50%-6px)] bg-card border border-border rounded-2xl p-4 active:scale-95"
              >
                <View className="flex-row items-center justify-between mb-2">
                  <Text className="text-2xl font-bold text-foreground">
                    T{table.number}
                  </Text>
                  <View
                    className={`w-3 h-3 rounded-full ${STATUS_COLORS[table.status]}`}
                  />
                </View>
                <Text className="text-sm text-muted-foreground">
                  {table.capacity} seats
                </Text>
                <Text className="text-xs text-muted-foreground mt-1">
                  {table.status}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>
      ))}
    </View>
  );
}
