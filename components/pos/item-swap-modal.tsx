import { useState } from "react";
import { View, Text, Pressable, ScrollView, Alert } from "react-native";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Order, OrderItem } from "@/types/order";
import { useOrderStore } from "@/stores/order-store";
import { AREAS } from "@/lib/mock/data";
import { cn } from "@/lib/utils";

interface ItemSwapModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  order: Order;
  onSuccess?: () => void;
}

export function ItemSwapModal({
  open,
  onOpenChange,
  order,
  onSuccess,
}: ItemSwapModalProps) {
  const [selectedItemIds, setSelectedItemIds] = useState<string[]>([]);
  const [targetTableId, setTargetTableId] = useState<string | null>(null);
  const { swapItems, getOrderForTable } = useOrderStore();

  const activeItems = order.items.filter((i) => i.status !== "CANCELLED");

  // Get list of other tables with active orders
  const availableTables = AREAS.flatMap((area) =>
    area.tables.filter((table) => {
      const tableOrder = getOrderForTable(table.id);
      return table.id !== order.tableId && tableOrder;
    })
  );

  const handleToggleItem = (itemId: string) => {
    setSelectedItemIds((prev) =>
      prev.includes(itemId) ? prev.filter((id) => id !== itemId) : [...prev, itemId]
    );
  };

  const handleSwap = () => {
    if (!targetTableId || selectedItemIds.length === 0) {
      Alert.alert("Invalid Selection", "Please select items and target table");
      return;
    }

    const targetOrder = getOrderForTable(targetTableId);
    if (!targetOrder) {
      Alert.alert("Error", "Target table has no active order");
      return;
    }

    swapItems(order.id, targetOrder.id, selectedItemIds);
    Alert.alert("Success", `${selectedItemIds.length} item(s) moved to Table ${targetTableId}`);
    onOpenChange(false);
    onSuccess?.();
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent onClose={() => onOpenChange(false)}>
        <DialogHeader>
          <DialogTitle>Swap Items Between Tables</DialogTitle>
        </DialogHeader>

        <ScrollView className="max-h-96">
          <View className="gap-4">
            {/* Select Items Section */}
            <View>
              <Text className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                Select Items from Table {order.tableId}
              </Text>
              <View className="bg-card border border-border rounded-xl p-3 gap-2">
                {activeItems.length === 0 ? (
                  <Text className="text-muted-foreground text-center py-4">
                    No items to swap
                  </Text>
                ) : (
                  activeItems.map((item) => (
                    <Pressable
                      key={item.id}
                      onPress={() => handleToggleItem(item.id)}
                      className={cn(
                        "p-3 rounded-lg border-2 flex-row items-center justify-between",
                        selectedItemIds.includes(item.id)
                          ? "bg-brand-info/20 border-brand-info"
                          : "bg-background border-border"
                      )}
                    >
                      <View className="flex-1">
                        <Text className="text-foreground font-medium">{item.name}</Text>
                        <Text className="text-muted-foreground text-xs">
                          {item.quantity} × ₹{item.price}
                        </Text>
                      </View>
                      <View
                        className={cn(
                          "w-5 h-5 rounded border-2 items-center justify-center",
                          selectedItemIds.includes(item.id)
                            ? "bg-brand-info border-brand-info"
                            : "border-border"
                        )}
                      >
                        {selectedItemIds.includes(item.id) && (
                          <Text className="text-white text-xs font-bold">✓</Text>
                        )}
                      </View>
                    </Pressable>
                  ))
                )}
              </View>
              <Text className="text-xs text-muted-foreground mt-2">
                Selected: {selectedItemIds.length} item(s)
              </Text>
            </View>

            {/* Target Table Selection */}
            <View>
              <Text className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                Select Target Table
              </Text>
              <View className="bg-card border border-border rounded-xl p-3 gap-2">
                {availableTables.length === 0 ? (
                  <Text className="text-muted-foreground text-center py-4">
                    No other tables with active orders
                  </Text>
                ) : (
                  availableTables.map((table) => (
                    <Pressable
                      key={table.id}
                      onPress={() => setTargetTableId(table.id)}
                      className={cn(
                        "p-3 rounded-lg border-2 flex-row items-center justify-between",
                        targetTableId === table.id
                          ? "bg-brand-info/20 border-brand-info"
                          : "bg-background border-border"
                      )}
                    >
                      <View className="flex-1">
                        <Text className="text-foreground font-medium">
                          Table {table.number}
                        </Text>
                        <Text className="text-muted-foreground text-xs">
                          Capacity: {table.capacity} seats
                        </Text>
                      </View>
                      <View
                        className={cn(
                          "w-5 h-5 rounded-full border-2",
                          targetTableId === table.id
                            ? "bg-brand-info border-brand-info"
                            : "border-border"
                        )}
                      />
                    </Pressable>
                  ))
                )}
              </View>
            </View>
          </View>
        </ScrollView>

        <DialogFooter>
          <View className="flex-row gap-3 w-full">
            <Button
              variant="secondary"
              className="flex-1"
              onPress={() => onOpenChange(false)}
            >
              <Text className="text-secondary-foreground font-semibold">Cancel</Text>
            </Button>
            <Button
              className="flex-1 bg-brand-info"
              onPress={handleSwap}
              disabled={selectedItemIds.length === 0 || !targetTableId}
            >
              <Text className="text-white font-semibold">Move Items</Text>
            </Button>
          </View>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
