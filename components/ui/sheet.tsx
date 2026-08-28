import {
  View,
  Text,
  Pressable,
  Modal,
  type ViewProps,
} from "react-native";
import { cn } from "@/lib/utils";

interface SheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children: React.ReactNode;
}

export function Sheet({ open, onOpenChange, children }: SheetProps) {
  return (
    <Modal
      visible={open}
      transparent
      animationType="slide"
      onRequestClose={() => onOpenChange(false)}
    >
      {children}
    </Modal>
  );
}

interface SheetOverlayProps extends ViewProps {}

export function SheetOverlay({ className, ...props }: SheetOverlayProps) {
  return (
    <View
      className={cn("absolute inset-0 bg-black/60", className)}
      {...props}
    />
  );
}

interface SheetContentProps extends ViewProps {
  side?: "bottom" | "top";
  onClose?: () => void;
}

export function SheetContent({
  side = "bottom",
  className,
  children,
  onClose,
  ...props
}: SheetContentProps) {
  return (
    <View className="flex-1 justify-end">
      <Pressable className="absolute inset-0" onPress={onClose} />
      <View
        className={cn(
          "bg-card border-t border-border rounded-t-2xl p-6 max-h-[85%] z-10",
          side === "top" && "rounded-b-2xl border-t-0",
          className
        )}
        {...props}
      >
        <View className="w-10 h-1 bg-border rounded-full self-center mb-4" />
        {children}
      </View>
    </View>
  );
}

export function SheetHeader({
  className,
  children,
  ...props
}: ViewProps) {
  return (
    <View className={cn("mb-4", className)} {...props}>
      {children}
    </View>
  );
}

export function SheetTitle({
  className,
  children,
  ...props
}: ViewProps & { children: React.ReactNode }) {
  return (
    <View {...props}>
      {typeof children === "string" ? (
        <Text className={cn("text-lg font-bold text-foreground", className)}>
          {children}
        </Text>
      ) : (
        <View className={cn("", className)}>{children}</View>
      )}
    </View>
  );
}

export function SheetFooter({
  className,
  children,
  ...props
}: ViewProps) {
  return (
    <View
      className={cn("flex-row justify-end gap-2 mt-4", className)}
      {...props}
    >
      {children}
    </View>
  );
}
