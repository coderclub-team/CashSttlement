import { View, Text, ScrollView, Pressable } from "react-native";
import { Stack, useRouter } from "expo-router";
import { useOrderStore } from "@/stores/order-store";
import { MOCK_KOTS } from "@/lib/mock/data";
import { Badge } from "@/components/ui/badge";
import { formatTime, cn } from "@/lib/utils";

const STATUS_CONFIG = {
  SENT: { bg: "bg-brand-warning", label: "Sent" },
  IN_PROGRESS: { bg: "bg-brand-info", label: "In Progress" },
  COMPLETED: { bg: "bg-brand-success", label: "Completed" },
};

export default function KOTListScreen() {
  const router = useRouter();
  const { kots } = useOrderStore();

  const allKots = { ...MOCK_KOTS, ...kots };
  const kotList = Object.values(allKots).sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  return (
    <>
      <Stack.Screen
        options={{
          title: "Kitchen Orders",
          headerShown: true,
          headerStyle: { backgroundColor: "#171313" },
          headerTintColor: "#FFD900",
          headerTitleStyle: { fontWeight: "700" },
        }}
      />
      <ScrollView className="flex-1 bg-background p-4">
        {kotList.length === 0 ? (
          <View className="items-center justify-center py-16">
            <Text className="text-5xl mb-4 opacity-30">☰</Text>
            <Text className="text-muted-foreground">No active KOTs</Text>
          </View>
        ) : (
          kotList.map((kot) => {
            const config = STATUS_CONFIG[kot.status];
            return (
              <Pressable
                key={kot.id}
                onPress={() => router.push(`/pos/kot/${kot.id}`)}
                className="bg-card border border-border rounded-2xl p-4 mb-3 active:scale-[0.98]"
              >
                <View className="flex-row items-center justify-between mb-3">
                  <View className="flex-row items-center gap-2">
                    <Text className="text-lg font-bold text-foreground">
                      KOT #{kot.kotNumber}
                    </Text>
                    <Badge variant={kot.type === "MODIFICATION" ? "warning" : "secondary"}>
                      <Text className="text-[10px] font-medium text-white">
                        {kot.type}
                      </Text>
                    </Badge>
                  </View>
                  <Badge className={config.bg}>
                    <Text className="text-xs font-medium text-white">
                      {config.label}
                    </Text>
                  </Badge>
                </View>

                <View className="flex-row items-center gap-2 mb-3">
                  <View className="bg-brand-info/20 px-2 py-1 rounded-lg">
                    <Text className="text-brand-info text-xs font-medium">
                      Table {kot.tableNumber}
                    </Text>
                  </View>
                  <Text className="text-muted-foreground text-xs">
                    {kot.items.length} items
                  </Text>
                </View>

                <View className="border-t border-border pt-3">
                  {kot.items.slice(0, 3).map((item, idx) => (
                    <View
                      key={idx}
                      className="flex-row items-center justify-between py-1"
                    >
                      <Text className="text-foreground text-sm">
                        {item.quantity} × {item.name}
                      </Text>
                      <Badge
                        variant={
                          item.action === "NEW"
                            ? "success"
                            : item.action === "ADDED"
                            ? "info"
                            : "destructive"
                        }
                      >
                        <Text className="text-[9px] text-white">
                          {item.action}
                        </Text>
                      </Badge>
                    </View>
                  ))}
                  {kot.items.length > 3 && (
                    <Text className="text-muted-foreground text-xs mt-1">
                      +{kot.items.length - 3} more items
                    </Text>
                  )}
                </View>

                <Text className="text-muted-foreground text-xs mt-3">
                  {formatTime(new Date(kot.createdAt))}
                </Text>
              </Pressable>
            );
          })
        )}
      </ScrollView>
    </>
  );
}
