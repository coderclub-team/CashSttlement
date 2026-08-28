import { View, Text, TextInput, Pressable, ScrollView } from "react-native";
import { Stack, useRouter } from "expo-router";

export default function CreateUserScreen() {
  const router = useRouter();

  return (
    <>
      <Stack.Screen options={{ title: "Create User" }} />
      <ScrollView className="flex-1 bg-background p-4">
        <View className="bg-card border border-border rounded-2xl p-4 mb-4">
          <Text className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">
            User Details
          </Text>
          <View className="space-y-4">
            <View>
              <Text className="text-foreground text-sm mb-2">Name</Text>
              <TextInput
                className="bg-background border border-border rounded-xl p-3 text-foreground"
                placeholder="Enter name"
                placeholderTextColor="#6e6357"
              />
            </View>
            <View>
              <Text className="text-foreground text-sm mb-2">Email</Text>
              <TextInput
                className="bg-background border border-border rounded-xl p-3 text-foreground"
                placeholder="Enter email"
                placeholderTextColor="#6e6357"
                keyboardType="email-address"
              />
            </View>
            <View>
              <Text className="text-foreground text-sm mb-2">Phone</Text>
              <TextInput
                className="bg-background border border-border rounded-xl p-3 text-foreground"
                placeholder="Enter phone"
                placeholderTextColor="#6e6357"
                keyboardType="phone-pad"
              />
            </View>
          </View>
        </View>

        <View className="bg-card border border-border rounded-2xl p-4 mb-4">
          <Text className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">
            Role
          </Text>
          <View className="flex-row flex-wrap gap-2">
            {["OWNER", "MANAGER", "CASHIER", "CAPTAIN", "KITCHEN", "INVENTORY_MANAGER"].map(
              (role) => (
                <Pressable
                  key={role}
                  className="px-4 py-2 bg-secondary rounded-xl"
                >
                  <Text className="text-secondary-foreground text-sm font-medium">
                    {role}
                  </Text>
                </Pressable>
              )
            )}
          </View>
        </View>

        <View className="flex-row gap-3">
          <Pressable
            onPress={() => router.back()}
            className="flex-1 bg-secondary py-4 rounded-2xl items-center"
          >
            <Text className="text-secondary-foreground font-semibold">
              Cancel
            </Text>
          </Pressable>
          <Pressable className="flex-1 bg-primary py-4 rounded-2xl items-center">
            <Text className="text-primary-foreground font-semibold">
              Create User
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </>
  );
}
