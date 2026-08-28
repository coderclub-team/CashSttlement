import { View, Text, type ViewProps } from "react-native";
import { cn } from "@/lib/utils";

interface AvatarProps extends ViewProps {
  name: string;
  size?: "sm" | "md" | "lg";
}

const sizeClasses = {
  sm: "w-8 h-8",
  md: "w-10 h-10",
  lg: "w-12 h-12",
};

const textSizeClasses = {
  sm: "text-xs",
  md: "text-sm",
  lg: "text-base",
};

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

function getColor(name: string): string {
  const colors = [
    "bg-brand-info",
    "bg-brand-orange",
    "bg-brand-error",
    "bg-amber-600",
    "bg-brand-success",
    "bg-sky-600",
    "bg-purple-600",
  ];
  const index =
    name.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0) %
    colors.length;
  return colors[index];
}

export function Avatar({
  name,
  size = "md",
  className,
  ...props
}: AvatarProps) {
  return (
    <View
      className={cn(
        "rounded-full items-center justify-center",
        sizeClasses[size],
        getColor(name),
        className
      )}
      {...props}
    >
      <Text className={cn("font-semibold text-white", textSizeClasses[size])}>
        {getInitials(name)}
      </Text>
    </View>
  );
}
