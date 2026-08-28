import { View, Text, Pressable, ScrollView } from "react-native";
import { useRouter, usePathname } from "expo-router";
import { ROUTES } from "@/lib/constants";
import { cn } from "@/lib/utils";

const NAV_ITEMS: { label: string; route: typeof ROUTES[keyof typeof ROUTES]; icon: string }[] = [
  { label: "Tables", route: ROUTES.POS, icon: "▦" },
  { label: "KOT", route: ROUTES.POS_KOT, icon: "☰" },
  { label: "Day End", route: ROUTES.DAYEND, icon: "💰" },
  { label: "Users", route: ROUTES.USERS, icon: "👤" },
  { label: "Roles", route: ROUTES.ROLES, icon: "🔑" },
  { label: "Online", route: ROUTES.ONLINE, icon: "🛒" },
  { label: "Admin", route: ROUTES.ADMIN, icon: "⚙" },
];

function NavIcon({ type }: { type: string }) {
  switch (type) {
    case "table":
      return (
        <View className="w-5 h-5 items-center justify-center">
          <Text className="text-lg">▦</Text>
        </View>
      );
    case "kot":
      return (
        <View className="w-5 h-5 items-center justify-center">
          <Text className="text-lg">☰</Text>
        </View>
      );
    case "dayend":
      return (
        <View className="w-5 h-5 items-center justify-center">
          <Text className="text-lg">💰</Text>
        </View>
      );
    case "users":
      return (
        <View className="w-5 h-5 items-center justify-center">
          <Text className="text-lg">👤</Text>
        </View>
      );
    case "roles":
      return (
        <View className="w-5 h-5 items-center justify-center">
          <Text className="text-lg">🔑</Text>
        </View>
      );
    case "online":
      return (
        <View className="w-5 h-5 items-center justify-center">
          <Text className="text-lg">🛒</Text>
        </View>
      );
    case "admin":
      return (
        <View className="w-5 h-5 items-center justify-center">
          <Text className="text-lg">⚙</Text>
        </View>
      );
    default:
      return null;
  }
}

interface SidebarContentProps {
  onClose?: () => void;
}

export function SidebarContent({ onClose }: SidebarContentProps) {
  const router = useRouter();
  const pathname = usePathname();

  const isActive = (route: string) =>
    pathname === route || pathname.startsWith(route + "/");

  const handleNav = (route: string) => {
    router.push(route as any);
    onClose?.();
  };

  return (
    <View className="w-72 bg-card border-r border-border h-full">
      <View className="px-4 py-5 border-b border-border">
        <Text className="text-xl font-bold text-primary">
          CashSttlement
        </Text>
        <Text className="text-xs text-muted-foreground mt-0.5">
          Restaurant POS
        </Text>
      </View>

      <ScrollView className="flex-1 py-3">
        {NAV_ITEMS.map((item) => {
          const active = isActive(item.route);
          return (
            <Pressable
              key={item.route}
              onPress={() => handleNav(item.route)}
              className={cn(
                "flex-row items-center gap-3 px-4 py-3 mx-2 rounded-xl mb-1",
                active
                  ? "bg-accent/20"
                  : "active:bg-secondary"
              )}
            >
              <NavIcon type={item.icon} />
              <Text
                className={cn(
                  "font-medium text-sm",
                  active ? "text-primary" : "text-foreground/70"
                )}
              >
                {item.label}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>

      <View className="px-4 py-4 border-t border-border">
        <View className="flex-row items-center gap-3">
          <View className="w-8 h-8 rounded-full bg-accent items-center justify-center">
            <Text className="text-primary text-xs font-bold">O</Text>
          </View>
          <View className="flex-1">
            <Text className="text-foreground text-sm font-medium">Owner</Text>
            <Text className="text-muted-foreground text-xs">owner@restaurant.com</Text>
          </View>
        </View>
      </View>
    </View>
  );
}
