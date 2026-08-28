import { useState } from "react";
import { View, Text, ScrollView, Pressable, useWindowDimensions } from "react-native";
import { Stack, useRouter } from "expo-router";
import { AREAS } from "@/lib/mock/data";
import { useOrderStore } from "@/stores/order-store";
import { useAppStore } from "@/stores/app-store";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { HamburgerButton } from "@/components/layout/hamburger-button";
import { useDrawer } from "@/components/layout/app-sidebar";
import { OrderTypeSelector } from "@/components/pos/order-type-selector";
import { OrderType } from "@/types/order";
import { cn } from "@/lib/utils";

const TABLE_STATUS_CONFIG = {
  AVAILABLE: { 
    bg: "bg-brand-dark", 
    border: "border-2 border-white/20", 
    label: "Empty", 
    dotColor: "bg-white/40",
    iconColor: "text-white/70"
  },
  OCCUPIED: { 
    bg: "bg-brand-orange/90", 
    border: "border-2 border-brand-orange/60", 
    label: "Order", 
    dotColor: "bg-brand-warning",
    iconColor: "text-white/80"
  },
  SETTLED: { 
    bg: "bg-brand-success/85", 
    border: "border-2 border-brand-success/60", 
    label: "Paid", 
    dotColor: "bg-brand-success",
    iconColor: "text-white/80"
  },
  RESERVED: { 
    bg: "bg-brand-warning/30", 
    border: "border-2 border-brand-warning/50", 
    label: "Reserved", 
    dotColor: "bg-brand-warning",
    iconColor: "text-brand-dark/70"
  },
};

function TableCardIcon({ capacity, iconColor }: { capacity: number; iconColor: string }) {
  return (
    <View className="items-center justify-center py-3">
      <View className="flex-row items-center gap-1 mb-1">
        <Text className={cn("text-lg", iconColor)}>🪑</Text>
        {capacity >= 4 && <Text className={cn("text-lg", iconColor)}>🪑</Text>}
      </View>
      {capacity > 4 && (
        <View className="flex-row items-center gap-1">
          <Text className={cn("text-lg", iconColor)}>🪑</Text>
          {capacity >= 6 && <Text className={cn("text-lg", iconColor)}>🪑</Text>}
        </View>
      )}
      {capacity >= 8 && (
        <View className="flex-row items-center gap-1 mt-1">
          <Text className={cn("text-lg", iconColor)}>🪑</Text>
          <Text className={cn("text-lg", iconColor)}>🪑</Text>
        </View>
      )}
    </View>
  );
}

export default function TablesScreen() {
  const router = useRouter();
  const { width: screenWidth } = useWindowDimensions();
  const { activeOrders, heldOrders, kots, getOrderForTable } = useOrderStore();
  const { currentOrderType, setCurrentOrderType } = useAppStore();
  const { openDrawer } = useDrawer();
  const [orderTypeSelectorOpen, setOrderTypeSelectorOpen] = useState(false);

  // Responsive grid: 3 columns for mobile (< 768px), 4 for tablet/desktop
  const numColumns = screenWidth < 768 ? 3 : 4;
  const gap = 12; // 3 in Tailwind = 12px
  const containerPadding = 16; // 4 in Tailwind = 16px
  const cardWidth = (screenWidth - containerPadding * 2 - gap * (numColumns - 1)) / numColumns;

  const handleOrderTypeSelect = (type: OrderType) => {
    setCurrentOrderType(type);
  };

  const getKotsForTable = (tableId: string) => {
    const order = getOrderForTable(tableId);
    if (!order) return [];
    return Object.values(kots).filter((k) => k.orderId === order.id);
  };

  const KOT_STATUS_CONFIG = {
    SENT: { bg: "bg-brand-warning", label: "Sent", textColor: "text-brand-dark" },
    IN_PROGRESS: { bg: "bg-brand-info", label: "In Progress", textColor: "text-white" },
    COMPLETED: { bg: "bg-brand-success", label: "Completed", textColor: "text-white" },
  };

  return (
    <View className="flex-1 bg-background">
      <Stack.Screen
        options={{
          title: "Tables",
          headerShown: true,
          headerStyle: {
            backgroundColor: "#FFF7E6",
          },
          headerTintColor: "#171313",
          headerTitleStyle: {
            fontWeight: "700",
            color: "#171313",
          },
          headerLeft: () => <HamburgerButton onPress={openDrawer} />,
          headerRight: () => (
            <Pressable
              onPress={() => setOrderTypeSelectorOpen(true)}
              className="flex-row items-center gap-2 px-4 py-2 bg-brand-info rounded-lg active:opacity-70 mr-4"
            >
              <Text className="text-white font-semibold text-sm">
                {currentOrderType
                  ? currentOrderType === "DINE_IN"
                    ? "🍽️"
                    : currentOrderType === "TAKE_AWAY"
                    ? "🛍️"
                    : currentOrderType === "PICK_UP"
                    ? "📦"
                    : "🚚"
                  : "📋"}
              </Text>
              <Text className="text-white font-semibold text-sm">
                {currentOrderType || "Type"}
              </Text>
            </Pressable>
          ),
        }}
      />

      <OrderTypeSelector
        open={orderTypeSelectorOpen}
        onOpenChange={setOrderTypeSelectorOpen}
        onSelect={handleOrderTypeSelect}
        currentType={currentOrderType}
      />

      <ScrollView className="flex-1 p-4">
        {AREAS.map((area) => (
          <View key={area.id} className="mb-8">
            <Text className="text-sm font-semibold text-brand-orange uppercase tracking-widest mb-4 px-1">
              {area.name}
            </Text>
            <View style={{ gap }}>
              {/* Create rows of cards based on numColumns */}
              {Array.from({ length: Math.ceil(area.tables.length / numColumns) }).map(
                (_, rowIndex) => (
                  <View key={rowIndex} className="flex-row" style={{ gap }}>
                    {area.tables
                      .slice(rowIndex * numColumns, (rowIndex + 1) * numColumns)
                      .map((table) => {
                        const config = TABLE_STATUS_CONFIG[table.status];
                        const tableKots = getKotsForTable(table.id);

                        return (
                          <Pressable
                            key={table.id}
                            onPress={() =>
                              router.push({
                                pathname: "/pos/order/[tableId]",
                                params: { tableId: table.id },
                              })
                            }
                            style={{ width: cardWidth }}
                            className={cn(
                              "rounded-xl p-3 active:scale-95",
                              config.bg,
                              config.border
                            )}
                          >
                            {/* Table Header */}
                            <View className="flex-row items-center justify-between mb-2">
                              <Text className="text-lg font-bold text-white">
                                T{table.number}
                              </Text>
                              <View className={cn("w-2 h-2 rounded-full", config.dotColor)} />
                            </View>

                            {/* Table Icon */}
                            <TableCardIcon capacity={table.capacity} iconColor={config.iconColor} />

                            {/* Capacity and Status Badge */}
                            <View className="flex-row items-center justify-between mt-2 mb-2">
                              <Text className="text-white/60 text-[11px] font-medium">
                                {table.capacity} seats
                              </Text>
                              <Badge
                                variant={
                                  table.status === "SETTLED"
                                    ? "success"
                                    : table.status === "OCCUPIED"
                                    ? "warning"
                                    : table.status === "RESERVED"
                                    ? "info"
                                    : "secondary"
                                }
                                className="px-1.5 py-0.5"
                              >
                                <Text className="text-[9px] font-semibold text-white">
                                  {config.label}
                                </Text>
                              </Badge>
                            </View>

                            {/* KOT Status Display */}
                            {tableKots.length > 0 && (
                              <View className="border-t border-white/15 pt-2 gap-1">
                                {tableKots.slice(0, 1).map((kot) => {
                                  const kotConfig = KOT_STATUS_CONFIG[kot.status];
                                  return (
                                    <Pressable
                                      key={kot.id}
                                      onPress={() => router.push(`/pos/kot/${kot.id}`)}
                                      className={cn(
                                        "flex-row items-center justify-between p-1 rounded-lg",
                                        kotConfig.bg
                                      )}
                                    >
                                      <Text className={cn("text-[10px] font-semibold", kotConfig.textColor)}>
                                        KOT #{kot.kotNumber}
                                      </Text>
                                      <Text className={cn("text-[8px] font-bold", kotConfig.textColor)}>
                                        {kotConfig.label}
                                      </Text>
                                    </Pressable>
                                  );
                                })}
                                {tableKots.length > 1 && (
                                  <Text className="text-white/50 text-[8px] px-1 font-medium">
                                    +{tableKots.length - 1} more
                                  </Text>
                                )}
                              </View>
                            )}
                          </Pressable>
                        );
                      })}
                  </View>
                )
              )}
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}
