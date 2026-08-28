import { cva, type VariantProps } from "class-variance-authority";
import { Text, Pressable, type PressableProps } from "react-native";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "flex-row items-center justify-center rounded-xl",
  {
    variants: {
      variant: {
        default: "bg-primary active:opacity-80",
        destructive: "bg-destructive active:opacity-80",
        outline: "border border-border bg-transparent active:bg-secondary",
        secondary: "bg-secondary active:opacity-80",
        ghost: "active:bg-secondary",
        link: "",
      },
      size: {
        default: "h-11 px-5 py-2.5",
        sm: "h-9 px-3 py-1.5",
        lg: "h-12 px-8 py-3",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

type ButtonVariant = "default" | "destructive" | "outline" | "secondary" | "ghost" | "link";
type ButtonSize = "default" | "sm" | "lg" | "icon";

interface ButtonProps extends PressableProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: React.ReactNode;
  className?: string;
}

function getTextColor(variant: ButtonVariant | undefined): string {
  switch (variant) {
    case "default":
      return "text-primary-foreground";
    case "destructive":
      return "text-destructive-foreground";
    case "outline":
      return "text-foreground";
    case "secondary":
      return "text-secondary-foreground";
    case "ghost":
      return "text-foreground";
    case "link":
      return "text-primary";
    default:
      return "text-primary-foreground";
  }
}

export function Button({
  variant = "default",
  size = "default",
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <Pressable
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    >
      {typeof children === "string" ? (
        <Text className={cn("text-sm font-semibold", getTextColor(variant))}>
          {children}
        </Text>
      ) : (
        children
      )}
    </Pressable>
  );
}

export { buttonVariants };
export type { ButtonVariant, ButtonSize };
