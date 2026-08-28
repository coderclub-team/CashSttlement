import { Stack } from "expo-router";
import { useColorScheme } from "nativewind";

export default function PosLayout() {
  const { colorScheme } = useColorScheme();

  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: colorScheme === "dark" ? "#0a0908" : "#FFF7E6" },
        headerTintColor: colorScheme === "dark" ? "#FFD900" : "#6E0F12",
        headerTitleStyle: { fontWeight: "700" },
      }}
    >
      <Stack.Screen name="index" options={{ title: "Tables", headerShown: false }} />
      <Stack.Screen name="order/[tableId]" options={{ title: "Order" }} />
      <Stack.Screen name="kot/index" options={{ title: "KOT" }} />
      <Stack.Screen name="kot/[kotId]" options={{ title: "KOT Detail" }} />
      <Stack.Screen name="billing/[tableId]" options={{ title: "Billing" }} />
    </Stack>
  );
}
