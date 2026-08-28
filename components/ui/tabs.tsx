import { View, Text, Pressable, type ViewProps } from "react-native";
import { cn } from "@/lib/utils";

interface TabsProps extends ViewProps {
  value: string;
  onValueChange: (value: string) => void;
  children: React.ReactNode;
}

export function Tabs({ value, onValueChange, children, className, ...props }: TabsProps) {
  return (
    <View className={cn("", className)} {...props}>
      {children}
    </View>
  );
}

interface TabsListProps extends ViewProps {}

export function TabsList({ className, children, ...props }: TabsListProps) {
  return (
    <View
      className={cn(
        "flex-row bg-secondary rounded-xl p-1",
        className
      )}
      {...props}
    >
      {children}
    </View>
  );
}

interface TabsTriggerProps {
  value: string;
  currentValue: string;
  onValueChange: (value: string) => void;
  children: React.ReactNode;
  className?: string;
}

export function TabsTrigger({
  value,
  currentValue,
  onValueChange,
  children,
  className,
}: TabsTriggerProps) {
  const isActive = value === currentValue;

  return (
    <Pressable
      onPress={() => onValueChange(value)}
      className={cn(
        "flex-1 py-2 rounded-lg items-center",
        isActive ? "bg-background" : "active:bg-background/50",
        className
      )}
    >
      {typeof children === "string" ? (
        <Text
          className={cn(
            "text-sm font-medium",
            isActive ? "text-foreground" : "text-muted-foreground"
          )}
        >
          {children}
        </Text>
      ) : (
        children
      )}
    </Pressable>
  );
}

interface TabsContentProps extends ViewProps {
  value: string;
  currentValue: string;
}

export function TabsContent({
  value,
  currentValue,
  children,
  className,
  ...props
}: TabsContentProps) {
  if (value !== currentValue) return null;

  return (
    <View className={cn("mt-3", className)} {...props}>
      {children}
    </View>
  );
}
