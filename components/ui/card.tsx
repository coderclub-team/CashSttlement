import { View, type ViewProps } from "react-native";
import { cn } from "@/lib/utils";

interface CardProps extends ViewProps {
  children: React.ReactNode;
}

export function Card({ className, children, ...props }: CardProps) {
  return (
    <View
      className={cn(
        "rounded-2xl border border-border bg-card p-4",
        className
      )}
      {...props}
    >
      {children}
    </View>
  );
}

export function CardHeader({
  className,
  children,
  ...props
}: CardProps) {
  return (
    <View className={cn("mb-3", className)} {...props}>
      {children}
    </View>
  );
}

export function CardTitle({
  className,
  children,
  ...props
}: CardProps) {
  return (
    <View {...props}>
      {typeof children === "string" ? (
        <View className={cn("flex-row items-center", className)}>
          {children}
        </View>
      ) : (
        <View className={cn("", className)}>{children}</View>
      )}
    </View>
  );
}

export function CardDescription({
  className,
  children,
  ...props
}: CardProps) {
  return <View {...props}>{children}</View>;
}

export function CardContent({
  className,
  children,
  ...props
}: CardProps) {
  return (
    <View className={cn("", className)} {...props}>
      {children}
    </View>
  );
}

export function CardFooter({
  className,
  children,
  ...props
}: CardProps) {
  return (
    <View
      className={cn("flex-row items-center mt-4", className)}
      {...props}
    >
      {children}
    </View>
  );
}
