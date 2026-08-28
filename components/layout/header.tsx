import { View, Text, Pressable } from "react-native";
import { useRouter } from "expo-router";

interface HeaderProps {
  title: string;
  showBack?: boolean;
  rightAction?: React.ReactNode;
}

export function Header({ title, showBack = false, rightAction }: HeaderProps) {
  const router = useRouter();

  return (
    <View className="flex-row items-center justify-between px-4 py-3 bg-card border-b border-border">
      <View className="flex-row items-center gap-3">
        {showBack && (
          <Pressable onPress={() => router.back()} className="p-1">
            <Text className="text-primary text-xl">←</Text>
          </Pressable>
        )}
        <Text className="text-lg font-bold text-foreground">{title}</Text>
      </View>
      {rightAction}
    </View>
  );
}
