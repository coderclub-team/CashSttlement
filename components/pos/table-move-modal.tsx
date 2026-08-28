import { useState } from "react";
import { View, Text, Pressable, ScrollView, Alert } from "react-native";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Order } from "@/types/order";
import { useOrderStore } from "@/stores/order-store";
import { AREAS } from "@/lib/mock/data";
import { cn, formatCurrency } from "@/lib/utils";

interface TableMoveModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  order: Order;
  onSuccess?: () => void;
}

export function TableMoveModal({
  open,
  onOpenChange,
  order,
  onSuccess,
}: TableMoveModalProps) {
  const [selectedTableId, setSelectedTableId] = useState<string | null>(null);
  const { moveOrder } = useOrderStore();

  const activeItems = order.items.filter((i) => i.status !== "CANCELLED");
  const orderTotal = activeItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  // Get available tables (AVAILABLE status only)
  const availableTables = AREAS.flatMap((area) =>
    area.tables.filter((table) => table.status === "AVAILABLE" && table.id !== order.tableId)
  );

  const handleMove = () => {
    if (!selectedTableId) {
      Alert.alert("Invalid Selection", "Please select a target table");
      return;
    }

    const selectedTable = availableTables.find((t) => t.id === selectedTableId);
    if (!selectedTable) {
      Alert.alert("Error", "Selected table is not available");
      return;
    }

    moveOrder(order.id, selectedTableId);
    Alert.alert(
      "Success",
      `Order moved from Table ${order.tableId} to Table ${selectedTable.number}`
    );
    onOpenChange(false);
    onSuccess?.();
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent onClose={() => onOpenChange(false)}>
        <DialogHeader>
          <DialogTitle>Move Order to Different Table</DialogTitle>
        </DialogHeader>

        <ScrollView className="max-h-96">
          <View className="gap-4">
            {/* Current Order Summary */}
            <View>
              <Text className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                Current Order (Table {order.tableId})
              </Text>
              <View className="bg-card border border-border rounded-xl p-3">
                <View className="flex-row items-center justify-between mb-2">
                  <Text className="text-foreground font-medium">Items Count</Text>
                  <Badge variant="secondary">
                    <Text className="text-xs text-white">{activeItems.length} items</Text>
                  </Badge>
                </View>
                <View className="flex-row items-center justify-between pt-2 border-t border-border">
                  <Text className="text-foreground font-medium">Order Total</Text>
                  <Text className="text-brand-error font-bold">₹{orderTotal}</Text>
                </View>
                <Text className="text-xs text-muted-foreground mt-3">
                  This entire order will be moved to the selected table.
                </Text>
              </View>
            </View>

            {/* Available Tables Selection */}
            <View>
              <Text className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                Available Tables
              </Text>
              <View className="bg-card border border-border rounded-xl p-3 gap-2">
                {availableTables.length === 0 ? (
                  <Text className="text-muted-foreground text-center py-4">
                    No available tables
                  </Text>
                ) : (
                  availableTables.map((table) => (
                    <Pressable
                      key={table.id}
                      onPress={() => setSelectedTableId(table.id)}
                      className={cn(
                        "p-3 rounded-lg border-2 flex-row items-center justify-between",
                        selectedTableId === table.id
                          ? "bg-brand-info/20 border-brand-info"
                          : "bg-background border-border"
                      )}
                    >
                      <View className="flex-1">
                        <Text className="text-foreground font-semibold text-lg">
                          Table {table.number}
                        </Text>
                        <View className="flex-row items-center gap-2 mt-1">
                          <Badge variant="success">
                            <Text className="text-[9px] text-white">AVAILABLE</Text>
                          </Badge>
                          <Text className="text-muted-foreground text-xs">
                            {table.capacity} seats
                          </Text>
                        </View>
                      </View>
                      <View
                        className={cn(
                          "w-6 h-6 rounded-full border-2 items-center justify-center",
                          selectedTableId === table.id
                            ? "bg-brand-info border-brand-info"
                            : "border-border"
                        )}
                      >
                        {selectedTableId === table.id && (
                          <Text className="text-white text-xs font-bold">✓</Text>
                        )}
                      </View>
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
              onPress={handleMove}
              disabled={!selectedTableId}
            >
              <Text className="text-white font-semibold">Move Order</Text>
            </Button>
          </View>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
