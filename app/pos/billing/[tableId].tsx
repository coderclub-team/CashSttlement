import { useState } from "react";
import { View, Text, ScrollView, Pressable, Alert } from "react-native";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import { useOrderStore } from "@/stores/order-store";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { formatCurrency, cn } from "@/lib/utils";
import { PaymentMethod, DiscountType } from "@/types/billing";

const PAYMENT_METHODS: { method: PaymentMethod; label: string; icon: string }[] = [
  { method: "CASH", label: "Cash", icon: "💵" },
  { method: "CARD", label: "Card", icon: "💳" },
  { method: "UPI", label: "UPI", icon: "📱" },
  { method: "NET_BANKING", label: "Net Banking", icon: "🏦" },
  { method: "CREDIT", label: "Credit", icon: "📝" },
];

export default function BillingScreen() {
  const { tableId } = useLocalSearchParams<{ tableId: string }>();
  const router = useRouter();
  const {
    getOrderForTable,
    generateBill,
    processPayment,
    settleOrder,
  } = useOrderStore();

  const order = getOrderForTable(tableId || "");
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod | null>(null);
  const [discountValue, setDiscountValue] = useState("0");
  const [discountType, setDiscountType] = useState<DiscountType>("NONE");
  const [isPaid, setIsPaid] = useState(false);
  const [isSettled, setIsSettled] = useState(false);

  if (!order) {
    return (
      <>
        <Stack.Screen
          options={{
            title: `Bill — Table ${tableId}`,
            headerShown: true,
            headerStyle: { backgroundColor: "#171313" },
            headerTintColor: "#FFD900",
            headerTitleStyle: { fontWeight: "700" },
          }}
        />
        <View className="flex-1 bg-background items-center justify-center p-4">
          <Text className="text-muted-foreground text-center">
            No active order for this table.{"\n"}Add items and send KOT first.
          </Text>
          <Button className="mt-4" onPress={() => router.back()}>
            <Text className="text-primary-foreground">Go Back</Text>
          </Button>
        </View>
      </>
    );
  }

  const activeItems = order.items.filter((i) => i.status !== "CANCELLED");
  const subtotal = activeItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const tax = Math.round(subtotal * 0.05);
  let discountAmount = 0;
  if (discountType === "PERCENTAGE") {
    discountAmount = Math.round((subtotal * parseFloat(discountValue || "0")) / 100);
  } else if (discountType === "FLAT") {
    discountAmount = parseInt(discountValue || "0");
  }
  const total = subtotal + tax - discountAmount;

  const handlePay = () => {
    if (!selectedMethod) {
      Alert.alert("Select Payment", "Please select a payment method");
      return;
    }
    setIsPaid(true);
  };

  const handleSettle = () => {
    settleOrder(order.id);
    setIsSettled(true);
    Alert.alert("Settled", "Order has been settled successfully", [
      { text: "OK", onPress: () => router.push("/pos") },
    ]);
  };

  if (isSettled) {
    return (
      <>
        <Stack.Screen
          options={{
            title: `Bill — Table ${tableId}`,
            headerShown: true,
            headerStyle: { backgroundColor: "#171313" },
            headerTintColor: "#FFD900",
            headerTitleStyle: { fontWeight: "700" },
          }}
        />
        <View className="flex-1 bg-background items-center justify-center p-4">
          <View className="bg-emerald-600/20 w-20 h-20 rounded-full items-center justify-center mb-4">
            <Text className="text-4xl">✓</Text>
          </View>
          <Text className="text-xl font-bold text-foreground mb-2">
            Payment Settled
          </Text>
          <Text className="text-muted-foreground text-center mb-6">
            Table {tableId} has been settled
          </Text>
          <Button onPress={() => router.push("/pos")}>
            <Text className="text-primary-foreground">Back to Tables</Text>
          </Button>
        </View>
      </>
    );
  }

  return (
    <>
      <Stack.Screen
        options={{
          title: `Bill — Table ${tableId}`,
          headerShown: true,
          headerStyle: { backgroundColor: "#171313" },
          headerTintColor: "#FFD900",
          headerTitleStyle: { fontWeight: "700" },
        }}
      />
      <ScrollView className="flex-1 bg-background p-4">
        {/* Bill Items */}
        <View className="bg-card border border-border rounded-2xl p-4 mb-4">
          <Text className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">
            Bill Summary
          </Text>
          {activeItems.map((item, idx) => (
            <View
              key={item.id}
              className="flex-row justify-between py-2 border-b border-border"
            >
              <Text className="text-foreground">
                {item.quantity} × {item.name}
              </Text>
              <Text className="text-foreground font-medium">
                {formatCurrency(item.quantity * item.price)}
              </Text>
            </View>
          ))}
        </View>

        {/* Discount */}
        <View className="bg-card border border-border rounded-2xl p-4 mb-4">
          <Text className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">
            Discount
          </Text>
          <View className="flex-row gap-2 mb-3">
            {(["NONE", "PERCENTAGE", "FLAT"] as DiscountType[]).map((type) => (
              <Pressable
                key={type}
                onPress={() => setDiscountType(type)}
                className={cn(
                  "flex-1 py-2.5 rounded-xl items-center",
                  discountType === type ? "bg-brand-info" : "bg-secondary"
                )}
              >
                <Text
                  className={cn(
                    "text-xs font-medium",
                    discountType === type ? "text-white" : "text-secondary-foreground"
                  )}
                >
                  {type === "NONE" ? "None" : type === "PERCENTAGE" ? "%" : "Flat"}
                </Text>
              </Pressable>
            ))}
          </View>
          {discountType !== "NONE" && (
            <Input
              placeholder={discountType === "PERCENTAGE" ? "Enter %" : "Enter amount"}
              value={discountValue}
              onChangeText={setDiscountValue}
              keyboardType="numeric"
            />
          )}
          {discountAmount > 0 && (
            <View className="flex-row justify-between mt-2">
              <Text className="text-muted-foreground text-sm">Discount</Text>
              <Text className="text-emerald-500 font-medium">
                −{formatCurrency(discountAmount)}
              </Text>
            </View>
          )}
        </View>

        {/* Totals */}
        <View className="bg-card border border-border rounded-2xl p-4 mb-4">
          <View className="flex-row justify-between py-1.5">
            <Text className="text-muted-foreground">Subtotal</Text>
            <Text className="text-foreground">{formatCurrency(subtotal)}</Text>
          </View>
          <View className="flex-row justify-between py-1.5">
            <Text className="text-muted-foreground">Tax (5%)</Text>
            <Text className="text-foreground">{formatCurrency(tax)}</Text>
          </View>
          {discountAmount > 0 && (
            <View className="flex-row justify-between py-1.5">
              <Text className="text-muted-foreground">Discount</Text>
              <Text className="text-emerald-500">
                −{formatCurrency(discountAmount)}
              </Text>
            </View>
          )}
          <View className="flex-row justify-between py-3 mt-2 border-t border-border">
            <Text className="text-lg font-bold text-foreground">Total</Text>
            <Text className="text-lg font-bold text-brand-warning">
              {formatCurrency(total)}
            </Text>
          </View>
        </View>

        {/* Payment Methods */}
        {!isPaid && (
          <View className="bg-card border border-border rounded-2xl p-4 mb-4">
            <Text className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">
              Payment Method
            </Text>
            <View className="flex-row flex-wrap gap-3">
              {PAYMENT_METHODS.map(({ method, label, icon }) => (
                <Pressable
                  key={method}
                  onPress={() => setSelectedMethod(method)}
                  className={cn(
                    "flex-row items-center gap-2 px-4 py-3 rounded-xl border",
                    selectedMethod === method
                      ? "bg-brand-info border-brand-info"
                      : "bg-secondary border-border"
                  )}
                >
                  <Text className="text-lg">{icon}</Text>
                  <Text
                    className={cn(
                      "font-medium text-sm",
                      selectedMethod === method
                        ? "text-white"
                        : "text-secondary-foreground"
                    )}
                  >
                    {label}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>
        )}

        {/* Actions */}
        <View className="flex-row gap-3 mb-6">
          <Button
            variant="secondary"
            className="flex-1"
            onPress={() => router.back()}
          >
            <Text className="text-secondary-foreground font-semibold">Back</Text>
          </Button>
          {!isPaid ? (
            <Button className="flex-1 bg-brand-error" onPress={handlePay}>
              <Text className="text-white font-semibold">
                Pay {formatCurrency(total)}
              </Text>
            </Button>
          ) : (
            <Button className="flex-1 bg-emerald-600" onPress={handleSettle}>
              <Text className="text-white font-semibold">Settle</Text>
            </Button>
          )}
        </View>
      </ScrollView>
    </>
  );
}
