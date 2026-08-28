import { View, Text, ScrollView, Pressable } from "react-native";
import { Stack, useRouter } from "expo-router";

const MOCK_USERS = [
  { id: "1", name: "Rajesh Kumar", role: "OWNER", status: "ACTIVE" },
  { id: "2", name: "Priya Sharma", role: "MANAGER", status: "ACTIVE" },
  { id: "3", name: "Amit Singh", role: "CASHIER", status: "ACTIVE" },
  { id: "4", name: "Suresh Patel", role: "CAPTAIN", status: "ACTIVE" },
  { id: "5", name: "Vikram Das", role: "KITCHEN", status: "INACTIVE" },
];

const ROLE_COLORS: Record<string, string> = {
  OWNER: "bg-purple-500",
  MANAGER: "bg-blue-500",
  CASHIER: "bg-emerald-500",
  CAPTAIN: "bg-yellow-500",
  KITCHEN: "bg-orange-500",
  INVENTORY_MANAGER: "bg-teal-500",
};

export default function UsersScreen() {
  const router = useRouter();

  return (
    <>
      <Stack.Screen
        options={{
          headerRight: () => (
            <Pressable
              onPress={() => router.push("/users/new")}
              className="bg-primary px-4 py-2 rounded-xl"
            >
              <Text className="text-primary-foreground font-semibold text-sm">
                + Add
              </Text>
            </Pressable>
          ),
        }}
      />
      <ScrollView className="flex-1 bg-background p-4">
        {MOCK_USERS.map((user) => (
          <Pressable
            key={user.id}
            onPress={() => router.push(`/users/${user.id}`)}
            className="bg-card border border-border rounded-2xl p-4 mb-3 flex-row items-center justify-between active:scale-[0.98]"
          >
            <View className="flex-1">
              <Text className="text-foreground font-semibold">{user.name}</Text>
              <View className="flex-row items-center gap-2 mt-1">
                <View className={`px-2 py-0.5 rounded-full ${ROLE_COLORS[user.role]}`}>
                  <Text className="text-white text-xs font-medium">
                    {user.role}
                  </Text>
                </View>
                <Text className="text-xs text-muted-foreground">
                  {user.status}
                </Text>
              </View>
            </View>
            <Text className="text-muted-foreground">→</Text>
          </Pressable>
        ))}
      </ScrollView>
    </>
  );
}
