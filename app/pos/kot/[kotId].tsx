import { useState } from "react";
import { View, Text, ScrollView, Pressable, Alert } from "react-native";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import { useOrderStore } from "@/stores/order-store";
import { MOCK_KOTS } from "@/lib/mock/data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { formatTime, cn } from "@/lib/utils";

const STATUS_CONFIG = {
  SENT: { bg: "bg-brand-warning", label: "Sent" },
  IN_PROGRESS: { bg: "bg-brand-info", label: "In Progress" },
  COMPLETED: { bg: "bg-brand-success", label: "Completed" },
};

export default function KOTDetailScreen() {
  const { kotId } = useLocalSearchParams<{ kotId: string }>();
  const router = useRouter();
  const { kots, completeKot, deleteKotItem, editKotItem, updateKotItemStatus } =
    useOrderStore();

  const allKots = { ...MOCK_KOTS, ...kots };
  const kot = allKots[kotId || ""];

  const [editingItem, setEditingItem] = useState<number | null>(null);
  const [editQuantity, setEditQuantity] = useState("1");
  const [editName, setEditName] = useState("");

  if (!kot) {
    return (
      <>
        <Stack.Screen
          options={{
            title: "KOT Detail",
            headerShown: true,
            headerStyle: { backgroundColor: "#171313" },
            headerTintColor: "#FFD900",
            headerTitleStyle: { fontWeight: "700" },
          }}
        />
        <View className="flex-1 bg-background items-center justify-center">
          <Text className="text-muted-foreground">KOT not found</Text>
        </View>
      </>
    );
  }

  const config = STATUS_CONFIG[kot.status];

  const handleDeleteItem = (index: number) => {
    Alert.alert("Delete Item", "Remove this item from KOT?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => deleteKotItem(kot.id, index),
      },
    ]);
  };

  const handleEditItem = (index: number) => {
    const item = kot.items[index];
    setEditingItem(index);
    setEditQuantity(item.quantity.toString());
    setEditName(item.name);
  };

  const handleSaveEdit = () => {
    if (editingItem !== null) {
      editKotItem(kot.id, editingItem, {
        name: editName,
        quantity: parseInt(editQuantity) || 1,
      });
      setEditingItem(null);
    }
  };

  const handleCancelItem = (index: number) => {
    updateKotItemStatus(kot.id, index);
  };

  return (
    <>
      <Stack.Screen
        options={{
          title: `KOT #${kot.kotNumber}`,
          headerShown: true,
          headerStyle: { backgroundColor: "#171313" },
          headerTintColor: "#FFD900",
          headerTitleStyle: { fontWeight: "700" },
        }}
      />
      <ScrollView className="flex-1 bg-background p-4">
        {/* KOT Header */}
        <View className="bg-card border border-border rounded-2xl p-4 mb-4">
          <View className="flex-row items-center justify-between mb-3">
            <View className="flex-row items-center gap-2">
              <Text className="text-lg font-bold text-foreground">
                KOT #{kot.kotNumber}
              </Text>
              <Badge variant={kot.type === "MODIFICATION" ? "warning" : "secondary"}>
                <Text className="text-[10px] font-medium text-white">
                  {kot.type}
                </Text>
              </Badge>
            </View>
            <Badge className={config.bg}>
              <Text className="text-xs font-medium text-white">{config.label}</Text>
            </Badge>
          </View>

          <View className="flex-row items-center gap-3 mb-3">
            <View className="bg-brand-info/20 px-3 py-1.5 rounded-lg">
              <Text className="text-brand-info text-sm font-medium">
                Table {kot.tableNumber}
              </Text>
            </View>
            <Text className="text-muted-foreground text-sm">
              {formatTime(new Date(kot.createdAt))}
            </Text>
          </View>
        </View>

        {/* KOT Items */}
        <View className="bg-card border border-border rounded-2xl p-4 mb-4">
          <Text className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">
            Items ({kot.items.length})
          </Text>
          {kot.items.map((item, idx) => (
            <View
              key={idx}
              className={cn(
                "flex-row items-center justify-between py-3 border-b border-border",
                item.action === "CANCELLED" && "opacity-50"
              )}
            >
              <View className="flex-1 mr-3">
                <Text
                  className={cn(
                    "text-foreground font-medium",
                    item.action === "CANCELLED" && "line-through"
                  )}
                >
                  {item.quantity} × {item.name}
                </Text>
                <Text className="text-muted-foreground text-xs mt-0.5">
                  {item.station}
                </Text>
              </View>
              <View className="flex-row items-center gap-2">
                <Badge
                  variant={
                    item.action === "NEW"
                      ? "success"
                      : item.action === "ADDED"
                      ? "info"
                      : "destructive"
                  }
                >
                  <Text className="text-[9px] text-white">{item.action}</Text>
                </Badge>
                {kot.status !== "COMPLETED" && item.action !== "CANCELLED" && (
                  <View className="flex-row gap-1">
                    <Pressable
                      onPress={() => handleEditItem(idx)}
                      className="w-7 h-7 rounded-lg bg-secondary items-center justify-center"
                    >
                      <Text className="text-foreground text-xs">✎</Text>
                    </Pressable>
                    <Pressable
                      onPress={() => handleCancelItem(idx)}
                      className="w-7 h-7 rounded-lg bg-brand-error/20 items-center justify-center"
                    >
                      <Text className="text-brand-error text-xs">✕</Text>
                    </Pressable>
                  </View>
                )}
              </View>
            </View>
          ))}
        </View>

        {/* Actions */}
        {kot.status !== "COMPLETED" && (
          <View className="flex-row gap-3">
            <Button
              variant="secondary"
              className="flex-1"
              onPress={() => router.back()}
            >
              <Text className="text-secondary-foreground font-semibold">Back</Text>
            </Button>
            <Button
              className="flex-1 bg-emerald-600"
              onPress={() => completeKot(kot.id)}
            >
              <Text className="text-white font-semibold">Complete</Text>
            </Button>
          </View>
        )}
      </ScrollView>

      {/* Edit Dialog */}
      <Dialog open={editingItem !== null} onOpenChange={() => setEditingItem(null)}>
        <DialogContent onClose={() => setEditingItem(null)}>
          <DialogHeader>
            <DialogTitle>Edit Item</DialogTitle>
          </DialogHeader>
          <View className="gap-3">
            <View>
              <Text className="text-sm text-muted-foreground mb-1">Name</Text>
              <Input value={editName} onChangeText={setEditName} />
            </View>
            <View>
              <Text className="text-sm text-muted-foreground mb-1">Quantity</Text>
              <Input
                value={editQuantity}
                onChangeText={setEditQuantity}
                keyboardType="numeric"
              />
            </View>
          </View>
          <DialogFooter>
            <Button variant="secondary" onPress={() => setEditingItem(null)}>
              <Text className="text-secondary-foreground">Cancel</Text>
            </Button>
            <Button onPress={handleSaveEdit}>
              <Text className="text-primary-foreground">Save</Text>
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
