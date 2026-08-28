import { useState } from "react";
import { View, Text, Pressable } from "react-native";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { OrderType } from "@/types/order";
import { cn } from "@/lib/utils";

interface OrderTypeSelectorProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSelect: (type: OrderType) => void;
  currentType?: OrderType | null;
}

const ORDER_TYPES: { type: OrderType; label: string; icon: string; description: string }[] = [
  {
    type: "DINE_IN",
    label: "Dine In",
    icon: "🍽️",
    description: "Eating at the restaurant",
  },
  {
    type: "TAKE_AWAY",
    label: "Take Away",
    icon: "🛍️",
    description: "Customer takes food away",
  },
  {
    type: "PICK_UP",
    label: "Pick Up",
    icon: "📦",
    description: "Pre-ordered, customer picks up",
  },
  {
    type: "DELIVERY",
    label: "Delivery",
    icon: "🚚",
    description: "Delivery to customer address",
  },
];

export function OrderTypeSelector({
  open,
  onOpenChange,
  onSelect,
  currentType,
}: OrderTypeSelectorProps) {
  const [selectedType, setSelectedType] = useState<OrderType | null>(currentType || null);

  const handleSelect = (type: OrderType) => {
    setSelectedType(type);
    onSelect(type);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent onClose={() => onOpenChange(false)}>
        <DialogHeader>
          <DialogTitle>Select Order Type</DialogTitle>
        </DialogHeader>

        <View className="gap-3">
          {ORDER_TYPES.map((orderType) => (
            <Pressable
              key={orderType.type}
              onPress={() => handleSelect(orderType.type)}
              className={cn(
                "p-4 rounded-2xl border-2 active:scale-95 flex-row items-center gap-4",
                selectedType === orderType.type
                  ? "bg-brand-info/20 border-brand-info"
                  : "bg-card border-border"
              )}
            >
              <Text className="text-3xl">{orderType.icon}</Text>
              <View className="flex-1">
                <Text
                  className={cn(
                    "text-base font-semibold",
                    selectedType === orderType.type ? "text-brand-info" : "text-foreground"
                  )}
                >
                  {orderType.label}
                </Text>
                <Text className="text-xs text-muted-foreground mt-0.5">
                  {orderType.description}
                </Text>
              </View>
              {selectedType === orderType.type && (
                <View className="w-6 h-6 rounded-full bg-brand-info items-center justify-center">
                  <Text className="text-white text-xs font-bold">✓</Text>
                </View>
              )}
            </Pressable>
          ))}
        </View>

        <View className="flex-row gap-3 mt-4">
          <Button
            variant="secondary"
            className="flex-1"
            onPress={() => onOpenChange(false)}
          >
            <Text className="text-secondary-foreground font-semibold">Cancel</Text>
          </Button>
          <Button
            className="flex-1 bg-brand-info"
            onPress={() => selectedType && handleSelect(selectedType)}
            disabled={!selectedType}
          >
            <Text className="text-white font-semibold">Confirm</Text>
          </Button>
        </View>
      </DialogContent>
    </Dialog>
  );
}
