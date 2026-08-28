import { View, Text, TextInput, Pressable, ScrollView } from "react-native";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";

export default function EditUserScreen() {
  const { userId } = useLocalSearchParams();
  const router = useRouter();

  return (
    <>
      <Stack.Screen options={{ title: "Edit User" }} />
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
                defaultValue="Rajesh Kumar"
                placeholderTextColor="#6e6357"
              />
            </View>
            <View>
              <Text className="text-foreground text-sm mb-2">Email</Text>
              <TextInput
                className="bg-background border border-border rounded-xl p-3 text-foreground"
                defaultValue="rajesh@example.com"
                placeholderTextColor="#6e6357"
                keyboardType="email-address"
              />
            </View>
            <View>
              <Text className="text-foreground text-sm mb-2">Phone</Text>
              <TextInput
                className="bg-background border border-border rounded-xl p-3 text-foreground"
                defaultValue="+91 98765 43210"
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
                  className={`px-4 py-2 rounded-xl ${
                    role === "OWNER" ? "bg-primary" : "bg-secondary"
                  }`}
                >
                  <Text
                    className={`text-sm font-medium ${
                      role === "OWNER"
                        ? "text-primary-foreground"
                        : "text-secondary-foreground"
                    }`}
                  >
                    {role}
                  </Text>
                </Pressable>
              )
            )}
          </View>
        </View>

        <View className="flex-row gap-3 mb-4">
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
              Save Changes
            </Text>
          </Pressable>
        </View>

        <Pressable className="bg-destructive/10 py-4 rounded-2xl items-center mb-4">
          <Text className="text-destructive font-semibold">
            Deactivate User
          </Text>
        </Pressable>
      </ScrollView>
    </>
  );
}
