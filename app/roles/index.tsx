import { View, Text, ScrollView, Pressable } from "react-native";
import { Stack, useRouter } from "expo-router";

const MOCK_ROLES = [
  { id: "1", name: "OWNER", description: "Full access to all features", permissionCount: 18, isSystem: true },
  { id: "2", name: "MANAGER", description: "Orders, reports, inventory", permissionCount: 14, isSystem: true },
  { id: "3", name: "CASHIER", description: "Orders and billing", permissionCount: 8, isSystem: true },
  { id: "4", name: "CAPTAIN", description: "Order taking and KOT", permissionCount: 6, isSystem: true },
  { id: "5", name: "KITCHEN", description: "View and update KOTs", permissionCount: 3, isSystem: true },
  { id: "6", name: "INVENTORY_MANAGER", description: "Stock and suppliers", permissionCount: 5, isSystem: true },
];

export default function RolesScreen() {
  const router = useRouter();

  return (
    <>
      <Stack.Screen options={{ title: "Roles & Permissions" }} />
      <ScrollView className="flex-1 bg-background p-4">
        {MOCK_ROLES.map((role) => (
          <Pressable
            key={role.id}
            onPress={() => router.push(`/roles/${role.id}`)}
            className="bg-card border border-border rounded-2xl p-4 mb-3 active:scale-[0.98]"
          >
            <View className="flex-row items-center justify-between mb-2">
              <Text className="text-lg font-bold text-foreground">{role.name}</Text>
              <View className="bg-secondary px-3 py-1 rounded-full">
                <Text className="text-secondary-foreground text-xs font-medium">
                  {role.permissionCount} perms
                </Text>
              </View>
            </View>
            <Text className="text-muted-foreground text-sm">{role.description}</Text>
            {role.isSystem && (
              <Text className="text-xs text-muted-foreground mt-2">System role</Text>
            )}
          </Pressable>
        ))}
      </ScrollView>
    </>
  );
}
