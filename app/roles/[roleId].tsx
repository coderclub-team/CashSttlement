import { View, Text, ScrollView, Pressable, Switch } from "react-native";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";

const PERMISSION_GROUPS = [
  {
    name: "Orders",
    permissions: [
      { key: "orders:create", label: "Create orders" },
      { key: "orders:read", label: "View orders" },
      { key: "orders:update", label: "Edit orders" },
      { key: "orders:delete", label: "Delete orders" },
      { key: "orders:hold", label: "Hold orders" },
      { key: "orders:cancel", label: "Cancel orders" },
    ],
  },
  {
    name: "KOT",
    permissions: [
      { key: "kot:send", label: "Send KOT" },
      { key: "kot:modify", label: "Modify KOT" },
    ],
  },
  {
    name: "Billing",
    permissions: [
      { key: "billing:create", label: "Create bills" },
      { key: "billing:process_payment", label: "Process payments" },
      { key: "billing:discount", label: "Apply discounts" },
    ],
  },
  {
    name: "Management",
    permissions: [
      { key: "tables:manage", label: "Manage tables" },
      { key: "menu:manage", label: "Manage menu" },
      { key: "inventory:manage", label: "Manage inventory" },
      { key: "reports:view", label: "View reports" },
      { key: "users:manage", label: "Manage users" },
      { key: "roles:manage", label: "Manage roles" },
      { key: "settings:manage", label: "Manage settings" },
    ],
  },
];

export default function RoleDetailScreen() {
  const { roleId } = useLocalSearchParams();
  const router = useRouter();

  return (
    <>
      <Stack.Screen options={{ title: "Role Details" }} />
      <ScrollView className="flex-1 bg-background p-4">
        <View className="bg-card border border-border rounded-2xl p-4 mb-4">
          <Text className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">
            Role Info
          </Text>
          <View className="space-y-3">
            <View>
              <Text className="text-foreground text-sm mb-2">Name</Text>
              <Text className="text-foreground font-medium">OWNER</Text>
            </View>
            <View>
              <Text className="text-foreground text-sm mb-2">Description</Text>
              <Text className="text-muted-foreground">
                Full access to all features
              </Text>
            </View>
          </View>
        </View>

        <View className="bg-card border border-border rounded-2xl p-4 mb-4">
          <Text className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4">
            Permissions
          </Text>
          {PERMISSION_GROUPS.map((group) => (
            <View key={group.name} className="mb-4">
              <Text className="text-foreground font-semibold mb-2">
                {group.name}
              </Text>
              {group.permissions.map((perm) => (
                <View
                  key={perm.key}
                  className="flex-row items-center justify-between py-2 border-b border-border"
                >
                  <Text className="text-foreground text-sm">{perm.label}</Text>
                  <Switch
                    value={true}
                    trackColor={{ false: "#2b2219", true: "#ff4d00" }}
                    thumbColor="#ffffff"
                  />
                </View>
              ))}
            </View>
          ))}
        </View>

        <View className="flex-row gap-3">
          <Pressable
            onPress={() => router.back()}
            className="flex-1 bg-secondary py-4 rounded-2xl items-center"
          >
            <Text className="text-secondary-foreground font-semibold">
              Back
            </Text>
          </Pressable>
          <Pressable className="flex-1 bg-primary py-4 rounded-2xl items-center">
            <Text className="text-primary-foreground font-semibold">
              Save Changes
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </>
  );
}
