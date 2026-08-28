import { useState, useCallback } from "react";
import { View, Text, ScrollView, Pressable, FlatList } from "react-native";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import { useOrderStore } from "@/stores/order-store";
import { useAppStore } from "@/stores/app-store";
import { MENU_ITEMS, MENU_CATEGORIES } from "@/lib/mock/data";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { ItemSwapModal } from "@/components/pos/item-swap-modal";
import { TableMoveModal } from "@/components/pos/table-move-modal";
import { formatCurrency, cn } from "@/lib/utils";
import { MenuItem } from "@/types/menu";

export default function OrderScreen() {
  const { tableId } = useLocalSearchParams<{ tableId: string }>();
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [cartItems, setCartItems] = useState<
    Array<{ menuItem: MenuItem; quantity: number }>
  >([]);
  const [showCart, setShowCart] = useState(false);
  const [itemSwapModalOpen, setItemSwapModalOpen] = useState(false);
  const [tableMoveModalOpen, setTableMoveModalOpen] = useState(false);

  const { addItem, sendKot, getOrderForTable, createOrder, updateItemQuantity, removeItem } =
    useOrderStore();
  const { currentOrderType } = useAppStore();

  const existingOrder = getOrderForTable(tableId || "");

  const filteredItems =
    selectedCategory === "All"
      ? MENU_ITEMS
      : MENU_ITEMS.filter(
          (item) =>
            item.categoryId ===
            MENU_CATEGORIES.find((c) => c.name === selectedCategory)?.id
        );

  const addToCart = (menuItem: MenuItem) => {
    setCartItems((prev) => {
      const existing = prev.find((c) => c.menuItem.id === menuItem.id);
      if (existing) {
        return prev.map((c) =>
          c.menuItem.id === menuItem.id
            ? { ...c, quantity: c.quantity + 1 }
            : c
        );
      }
      return [...prev, { menuItem, quantity: 1 }];
    });
  };

  const updateCartQuantity = (menuItemId: string, delta: number) => {
    setCartItems((prev) => {
      const updated = prev.map((c) =>
        c.menuItem.id === menuItemId
          ? { ...c, quantity: c.quantity + delta }
          : c
      );
      return updated.filter((c) => c.quantity > 0);
    });
  };

  const cartTotal = cartItems.reduce(
    (sum, c) => sum + c.menuItem.price * c.quantity,
    0
  );

  const handleSendKot = () => {
    let order = existingOrder;
    if (!order) {
      order = createOrder(tableId || "");
    }
    cartItems.forEach((c) => {
      for (let i = 0; i < c.quantity; i++) {
        addItem(order!.id, {
          menuItemId: c.menuItem.id,
          name: c.menuItem.name,
          price: c.menuItem.price,
          quantity: 1,
          station: c.menuItem.station,
        });
      }
    });
    sendKot(order.id);
    setCartItems([]);
    setShowCart(false);
  };

  return (
    <>
      <Stack.Screen
        options={{
          title: `Table ${tableId}`,
          headerShown: true,
          headerStyle: { backgroundColor: "#171313" },
          headerTintColor: "#FF8C42",
          headerTitleStyle: { fontWeight: "700" },
          headerRight: () => (
            <Pressable
              onPress={() => setShowCart(!showCart)}
              className="bg-brand-error px-4 py-2 rounded-xl flex-row items-center gap-2"
            >
              <Text className="text-white font-semibold text-sm">
                🛒 {cartItems.length}
              </Text>
              {cartItems.length > 0 && (
                <View className="bg-brand-warning w-5 h-5 rounded-full items-center justify-center">
                  <Text className="text-brand-dark text-[10px] font-bold">
                    {cartItems.reduce((s, c) => s + c.quantity, 0)}
                  </Text>
                </View>
              )}
            </Pressable>
          ),
        }}
      />
      <View className="flex-1 bg-background">
        {/* Existing Order Items */}
        {existingOrder && existingOrder.items.length > 0 && (
          <View className="bg-brand-info/10 border-b border-border p-3">
            <View className="flex-row items-center justify-between mb-2">
              <View className="flex-1">
                <Text className="text-sm font-semibold text-brand-info">
                  Current Order (KOT #{existingOrder.kotSent ? "Sent" : "Pending"})
                </Text>
                {currentOrderType && (
                  <Badge variant="info" className="mt-1 self-start">
                    <Text className="text-xs text-white">
                      {currentOrderType === "DINE_IN"
                        ? "🍽️ Dine In"
                        : currentOrderType === "TAKE_AWAY"
                        ? "🛍️ Take Away"
                        : currentOrderType === "PICK_UP"
                        ? "📦 Pick Up"
                        : "🚚 Delivery"}
                    </Text>
                  </Badge>
                )}
              </View>
              <Badge variant="warning">
                <Text className="text-xs text-white">
                  {existingOrder.items.filter((i) => i.status === "ACTIVE").length} pending
                </Text>
              </Badge>
            </View>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {existingOrder.items
                .filter((i) => i.status !== "CANCELLED")
                .map((item) => (
                  <View
                    key={item.id}
                    className="bg-card border border-border rounded-xl p-2 mr-2 min-w-[140px]"
                  >
                    <Text className="text-foreground text-xs font-medium" numberOfLines={1}>
                      {item.name}
                    </Text>
                    <Text className="text-muted-foreground text-[10px]">
                      {item.quantity} × {formatCurrency(item.price)}
                    </Text>
                    <Badge
                      variant={
                        item.status === "SENT"
                          ? "info"
                          : item.status === "ACTIVE"
                          ? "warning"
                          : "destructive"
                      }
                      className="mt-1 self-start"
                    >
                      <Text className="text-[9px] text-white">{item.status}</Text>
                    </Badge>
                  </View>
                ))}
            </ScrollView>

            {/* Action Buttons */}
            <View className="flex-row gap-2 mt-3 pt-2 border-t border-brand-info/30">
              <Button
                variant="secondary"
                size="sm"
                className="flex-1"
                onPress={() => setItemSwapModalOpen(true)}
              >
                <Text className="text-secondary-foreground text-xs font-semibold">
                  ↔️ Swap Items
                </Text>
              </Button>
              <Button
                variant="secondary"
                size="sm"
                className="flex-1"
                onPress={() => setTableMoveModalOpen(true)}
              >
                <Text className="text-secondary-foreground text-xs font-semibold">
                  📍 Move Table
                </Text>
              </Button>
            </View>
          </View>
        )}

        {/* Cart Panel */}
        {showCart && (
          <View className="bg-brand-warning/5 border-b border-brand-warning/30 p-4">
            <View className="flex-row items-center justify-between mb-3">
              <Text className="text-sm font-bold text-brand-warning uppercase tracking-wider">
                Cart
              </Text>
              <Pressable onPress={() => setShowCart(false)}>
                <Text className="text-brand-warning text-sm">✕</Text>
              </Pressable>
            </View>
            {cartItems.length === 0 ? (
              <Text className="text-muted-foreground text-center py-4">
                Cart is empty
              </Text>
            ) : (
              <>
                {cartItems.map((c) => (
                  <View
                    key={c.menuItem.id}
                    className="flex-row items-center justify-between py-2 border-b border-border"
                  >
                    <View className="flex-1">
                      <Text className="text-foreground font-medium text-sm">
                        {c.menuItem.name}
                      </Text>
                      <Text className="text-muted-foreground text-xs">
                        {formatCurrency(c.menuItem.price)}
                      </Text>
                    </View>
                    <View className="flex-row items-center gap-3">
                      <Pressable
                        onPress={() => updateCartQuantity(c.menuItem.id, -1)}
                        className="w-7 h-7 rounded-full bg-secondary items-center justify-center"
                      >
                        <Text className="text-foreground font-bold">−</Text>
                      </Pressable>
                      <Text className="text-foreground font-medium w-6 text-center">
                        {c.quantity}
                      </Text>
                      <Pressable
                        onPress={() => updateCartQuantity(c.menuItem.id, 1)}
                        className="w-7 h-7 rounded-full bg-secondary items-center justify-center"
                      >
                        <Text className="text-foreground font-bold">+</Text>
                      </Pressable>
                    </View>
                  </View>
                ))}
                <View className="flex-row items-center justify-between mt-3 pt-3 border-t border-border">
                  <Text className="text-foreground font-semibold">
                    Total: {formatCurrency(cartTotal)}
                  </Text>
                  <Button size="sm" onPress={handleSendKot}>
                    <Text className="text-primary-foreground font-semibold text-sm">
                      Send KOT
                    </Text>
                  </Button>
                </View>
              </>
            )}
          </View>
        )}

        {/* Category Filter */}
        <View className="px-4 pt-3">
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
          >
            {["All", ...MENU_CATEGORIES.map((c) => c.name)].map((cat) => (
              <Pressable
                key={cat}
                onPress={() => setSelectedCategory(cat)}
                className={cn(
                  "px-4 py-2 rounded-full mr-2",
                  selectedCategory === cat
                    ? "bg-brand-info"
                    : "bg-secondary"
                )}
              >
                <Text
                  className={cn(
                    "text-sm font-medium",
                    selectedCategory === cat
                      ? "text-white"
                      : "text-secondary-foreground"
                  )}
                >
                  {cat}
                </Text>
              </Pressable>
            ))}
          </ScrollView>
        </View>

        {/* Menu Items */}
        <ScrollView className="flex-1 px-4 pt-2">
          {filteredItems.map((item) => (
            <Pressable
              key={item.id}
              onPress={() => addToCart(item)}
              className="flex-row items-center justify-between py-3 border-b border-border active:bg-secondary/50"
            >
              <View className="flex-1 mr-3">
                <Text className="text-foreground font-medium">{item.name}</Text>
                <Text className="text-muted-foreground text-xs mt-0.5" numberOfLines={1}>
                  {item.description}
                </Text>
                <View className="flex-row items-center gap-2 mt-1">
                  <Text className="text-brand-error font-semibold">
                    {formatCurrency(item.price)}
                  </Text>
                  <Badge variant="secondary" className="px-1.5 py-0">
                    <Text className="text-[9px] text-muted-foreground">
                      {item.station}
                    </Text>
                  </Badge>
                </View>
              </View>
              <View className="bg-brand-warning w-9 h-9 rounded-xl items-center justify-center active:scale-90">
                <Text className="text-brand-dark text-xl font-bold">+</Text>
              </View>
            </Pressable>
          ))}
        </ScrollView>

        {/* Bottom Actions */}
        <View className="flex-row gap-3 p-4 bg-brand-dark border-t border-border">
          <Button
            variant="secondary"
            className="flex-1"
            onPress={() => {}}
          >
            <Text className="text-secondary-foreground font-semibold">Hold</Text>
          </Button>
          <Button
            className="flex-1 bg-brand-error"
            onPress={() => {
              if (existingOrder) {
                sendKot(existingOrder.id);
              }
            }}
          >
            <Text className="text-white font-semibold">Send KOT</Text>
          </Button>
          <Button
            className="flex-1 bg-brand-info"
            onPress={() => router.push(`/pos/billing/${tableId}`)}
          >
            <Text className="text-white font-semibold">Bill</Text>
          </Button>
        </View>
      </View>

      {/* Modals */}
      {existingOrder && (
        <>
          <ItemSwapModal
            open={itemSwapModalOpen}
            onOpenChange={setItemSwapModalOpen}
            order={existingOrder}
            onSuccess={() => {}}
          />
          <TableMoveModal
            open={tableMoveModalOpen}
            onOpenChange={setTableMoveModalOpen}
            order={existingOrder}
            onSuccess={() => router.back()}
          />
        </>
      )}
    </>
  );
}
