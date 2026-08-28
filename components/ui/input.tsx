import { TextInput, type TextInputProps, type ViewProps } from "react-native";
import { cn } from "@/lib/utils";

interface InputProps extends TextInputProps {
  className?: string;
  containerClassName?: string;
}

export function Input({
  className,
  containerClassName,
  ...props
}: InputProps) {
  return (
    <TextInput
      className={cn(
        "flex h-11 w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm text-foreground",
        "placeholder:text-muted-foreground",
        "web:focus:outline-none web:focus:ring-2 web:focus:ring-ring web:focus:ring-offset-2",
        "disabled:opacity-50 disabled:web:cursor-not-allowed",
        className
      )}
      placeholderTextColor="#9ca3af"
      {...props}
    />
  );
}
