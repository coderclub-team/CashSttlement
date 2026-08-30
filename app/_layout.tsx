import { useEffect } from "react";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useColorScheme } from "nativewind";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { AppSidebar } from "@/components/layout/app-sidebar";
import { useAppStore } from "@/stores/app-store";
import { ThemeProvider, useTheme } from "../packages/theme";
import "../global.css";

function InnerLayout() {
  const { colorScheme, setColorScheme } = useColorScheme();
  const { resolved } = useTheme();

  // Apply resolved theme to NativeWind
  useEffect(() => {
    setColorScheme(resolved);
  }, [resolved, setColorScheme]);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <StatusBar style={colorScheme === "dark" ? "light" : "dark"} />
      <AppSidebar>
        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: {
              backgroundColor: colorScheme === "dark" ? "#0a0908" : "#FFF7E6",
            },
          }}
        />
      </AppSidebar>
    </GestureHandlerRootView>
  );
}

export default function RootLayout() {
  const themePref = useAppStore((s) => s.theme);

  return (
    <ThemeProvider initialPreference={themePref}>
      <InnerLayout />
    </ThemeProvider>
  );
}
