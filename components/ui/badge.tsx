import { View, Text, type ViewProps } from "react-native";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "flex-row items-center rounded-full px-2.5 py-0.5",
  {
    variants: {
      variant: {
        default: "bg-primary",
        secondary: "bg-secondary",
        destructive: "bg-destructive",
        outline: "border border-border bg-transparent",
        success: "bg-emerald-600",
        warning: "bg-amber-500",
        info: "bg-sky-600",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

type BadgeVariant = "default" | "secondary" | "destructive" | "outline" | "success" | "warning" | "info";

function getBadgeTextColor(variant: BadgeVariant | undefined): string {
  switch (variant) {
    case "default":
      return "text-primary-foreground";
    case "secondary":
      return "text-secondary-foreground";
    case "destructive":
      return "text-destructive-foreground";
    case "outline":
      return "text-foreground";
    case "success":
      return "text-white";
    case "warning":
      return "text-white";
    case "info":
      return "text-white";
    default:
      return "text-primary-foreground";
  }
}

interface BadgeProps extends ViewProps {
  variant?: BadgeVariant;
  children: React.ReactNode;
}

export function Badge({
  variant = "default",
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <View className={cn(badgeVariants({ variant }), className)} {...props}>
      {typeof children === "string" ? (
        <Text className={cn("text-xs font-medium", getBadgeTextColor(variant))}>
          {children}
        </Text>
      ) : (
        children
      )}
    </View>
  );
}

export type { BadgeVariant };
