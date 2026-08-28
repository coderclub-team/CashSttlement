import { useEffect } from "react";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Appearance } from "react-native";
import { useColorScheme } from "nativewind";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { AppSidebar } from "@/components/layout/app-sidebar";
import { useAppStore } from "@/stores/app-store";
import { resolveTheme } from "@/lib/theme";
import "../global.css";

export default function RootLayout() {
  const { colorScheme, setColorScheme } = useColorScheme();
  const theme = useAppStore((s) => s.theme);

  // Sync theme setting to NativeWind color scheme
  useEffect(() => {
    const resolved = resolveTheme(theme);
    setColorScheme(resolved);
  }, [theme, setColorScheme]);

  // Listen for system appearance changes when theme is set to 'system'
  useEffect(() => {
    if (theme !== "system") {
      return; // Skip listener if not using system theme
    }

    const subscription = Appearance.addChangeListener(() => {
      // System appearance changed, re-resolve and apply theme
      const resolved = resolveTheme("system");
      setColorScheme(resolved);
    });

    return () => subscription.remove();
  }, [theme, setColorScheme]);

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
