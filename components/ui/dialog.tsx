import {
  View,
  Text,
  Pressable,
  Modal,
  type ViewProps,
} from "react-native";
import { cn } from "@/lib/utils";

interface DialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children: React.ReactNode;
}

export function Dialog({ open, onOpenChange, children }: DialogProps) {
  return (
    <Modal
      visible={open}
      transparent
      animationType="fade"
      onRequestClose={() => onOpenChange(false)}
    >
      {children}
    </Modal>
  );
}

interface DialogOverlayProps extends ViewProps {}

export function DialogOverlay({ className, ...props }: DialogOverlayProps) {
  return (
    <View
      className={cn(
        "absolute inset-0 bg-black/60 items-center justify-center",
        className
      )}
      {...props}
    />
  );
}

interface DialogContentProps extends ViewProps {
  onClose?: () => void;
}

export function DialogContent({
  className,
  children,
  onClose,
  ...props
}: DialogContentProps) {
  return (
    <View className="flex-1 items-center justify-center p-6">
      <Pressable className="absolute inset-0" onPress={onClose} />
      <View
        className={cn(
          "w-full max-w-md bg-card rounded-2xl border border-border p-6 z-10",
          className
        )}
        {...props}
      >
        {children}
      </View>
    </View>
  );
}

interface DialogHeaderProps extends ViewProps {}

export function DialogHeader({
  className,
  children,
  ...props
}: DialogHeaderProps) {
  return (
    <View className={cn("mb-4", className)} {...props}>
      {children}
    </View>
  );
}

interface DialogTitleProps extends ViewProps {
  children: React.ReactNode;
}

export function DialogTitle({
  className,
  children,
  ...props
}: DialogTitleProps) {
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

interface DialogDescriptionProps extends ViewProps {
  children: React.ReactNode;
}

export function DialogDescription({
  className,
  children,
  ...props
}: DialogDescriptionProps) {
  return (
    <View {...props}>
      {typeof children === "string" ? (
        <Text className={cn("text-sm text-muted-foreground", className)}>
          {children}
        </Text>
      ) : (
        <View className={cn("", className)}>{children}</View>
      )}
    </View>
  );
}

interface DialogFooterProps extends ViewProps {}

export function DialogFooter({
  className,
  children,
  ...props
}: DialogFooterProps) {
  return (
    <View
      className={cn("flex-row justify-end gap-2 mt-4", className)}
      {...props}
    >
      {children}
    </View>
  );
}

export function DialogClose({
  onPress,
  children,
}: {
  onPress: () => void;
  children: React.ReactNode;
}) {
  return <Pressable onPress={onPress}>{children}</Pressable>;
}
