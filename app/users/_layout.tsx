import { Stack } from "expo-router";
import { useColorScheme } from "nativewind";
import { HamburgerButton } from "@/components/layout/hamburger-button";
import { useDrawer } from "@/components/layout/app-sidebar";

export default function UsersLayout() {
  const { colorScheme } = useColorScheme();
  const { openDrawer } = useDrawer();

  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: colorScheme === "dark" ? "#0a0908" : "#FFF7E6" },
        headerTintColor: colorScheme === "dark" ? "#FFD900" : "#6E0F12",
        headerTitleStyle: { fontWeight: "700" },
        headerLeft: () => <HamburgerButton onPress={openDrawer} />,
      }}
    >
      <Stack.Screen name="index" options={{ title: "Users" }} />
      <Stack.Screen name="new" options={{ title: "Create User" }} />
      <Stack.Screen name="[userId]" options={{ title: "Edit User" }} />
    </Stack>
  );
}
