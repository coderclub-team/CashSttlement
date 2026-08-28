import { View, Text } from "react-native";
import { Stack } from "expo-router";

export default function OnlineScreen() {
  return (
    <>
      <Stack.Screen
        options={{
          title: "Online Ordering",
          headerShown: true,
        }}
      />
      <View className="flex-1 items-center justify-center p-6 bg-background">
        <View className="items-center">
          <Text className="text-6xl mb-6">🛒</Text>
          <Text className="text-3xl font-bold text-foreground mb-3">
            Online Ordering
          </Text>
          <Text className="text-lg text-muted-foreground text-center mb-2">
            Coming Soon
          </Text>
          <Text className="text-sm text-muted-foreground text-center max-w-xs">
            Customer-facing online ordering website. Allow your customers to
            place orders directly from their phones.
          </Text>
          <View className="mt-8 px-6 py-3 bg-secondary rounded-xl">
            <Text className="text-secondary-foreground font-medium">
              Under Construction
            </Text>
          </View>
        </View>
      </View>
    </>
  );
}
