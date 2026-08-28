import { Pressable, Text } from "react-native";
import { cn } from "@/lib/utils";

interface HamburgerButtonProps {
  onPress: () => void;
  className?: string;
}

export function HamburgerButton({ onPress, className }: HamburgerButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      className={cn(
        "w-10 h-10 items-center justify-center rounded-lg active:bg-brand-black/10 ml-4",
        className
      )}
    >
      <Text className="text-brand-black text-2xl font-bold">☰</Text>
    </Pressable>
  );
}
