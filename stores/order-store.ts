import { create } from "zustand";
import { Order, OrderItem, KOT, KOTItem, OrderType, ContainerChargeConfig } from "@/types/order";
import { Bill, DiscountType, PaymentMethod, CustomerInfo, ContainerChargeInfo } from "@/types/billing";

interface OrderState {
  orders: Record<string, Order>;
  kots: Record<string, KOT>;
  bills: Record<string, Bill>;
  activeOrders: string[];
  heldOrders: string[];
  settledOrders: string[];
  kotCounter: number;

  createOrder: (tableId: string) => Order;
  addItem: (orderId: string, item: Pick<OrderItem, "menuItemId" | "name" | "price" | "quantity" | "station">) => void;
  removeItem: (orderId: string, itemId: string) => void;
  updateItemQuantity: (orderId: string, itemId: string, quantity: number) => void;
  holdOrder: (orderId: string) => void;
  resumeOrder: (orderId: string) => void;
  cancelItem: (orderId: string, itemId: string) => void;
  cancelOrder: (orderId: string) => void;
  sendKot: (orderId: string) => KOT;
  completeKot: (kotId: string) => void;
  updateKotItemStatus: (kotId: string, itemIndex: number) => void;
  deleteKotItem: (kotId: string, itemIndex: number) => void;
  editKotItem: (kotId: string, itemIndex: number, item: Partial<KOTItem>) => void;
  generateBill: (orderId: string, discount: number, discountType: DiscountType) => Bill;
  processPayment: (billId: string, method: PaymentMethod) => void;
  settleOrder: (orderId: string) => void;
  swapTable: (orderId: string, newTableId: string) => void;
  mergeOrders: (sourceOrderId: string, targetOrderId: string) => void;
  getOrderForTable: (tableId: string) => Order | undefined;
  setOrderType: (orderId: string, type: OrderType) => void;
  setContainerCharges: (orderId: string, charges: ContainerChargeConfig) => void;
  swapItems: (sourceOrderId: string, targetOrderId: string, itemIds: string[]) => void;
  moveOrder: (orderId: string, newTableId: string) => void;
}

export const useOrderStore = create<OrderState>((set, get) => ({
  orders: {},
  kots: {},
  bills: {},
  activeOrders: [],
  heldOrders: [],
  settledOrders: [],
  kotCounter: 1001,

  createOrder: (tableId: string) => {
    const order: Order = {
      id: Date.now().toString(),
      tableId,
      items: [],
      status: "OPEN",
      kotSent: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    set((state) => ({
      orders: { ...state.orders, [order.id]: order },
      activeOrders: [...state.activeOrders, order.id],
    }));
    return order;
  },

  addItem: (orderId, item) => {
    const newItem: OrderItem = {
      ...item,
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
      status: "ACTIVE",
      addedViaKot: false,
      cancelledViaKot: false,
    };
    set((state) => {
      const order = state.orders[orderId];
      if (!order) return state;
      return {
        orders: {
          ...state.orders,
          [orderId]: {
            ...order,
            items: [...order.items, newItem],
            updatedAt: new Date(),
          },
        },
      };
    });
  },

  removeItem: (orderId, itemId) => {
    set((state) => {
      const order = state.orders[orderId];
      if (!order) return state;
      return {
        orders: {
          ...state.orders,
          [orderId]: {
            ...order,
            items: order.items.filter((i) => i.id !== itemId),
            updatedAt: new Date(),
          },
        },
      };
    });
  },

  updateItemQuantity: (orderId, itemId, quantity) => {
    if (quantity <= 0) {
      get().removeItem(orderId, itemId);
      return;
    }
    set((state) => {
      const order = state.orders[orderId];
      if (!order) return state;
      return {
        orders: {
          ...state.orders,
          [orderId]: {
            ...order,
            items: order.items.map((i) =>
              i.id === itemId ? { ...i, quantity } : i
            ),
            updatedAt: new Date(),
          },
        },
      };
    });
  },

  holdOrder: (orderId) => {
    set((state) => {
      const order = state.orders[orderId];
      if (!order) return state;
      return {
        orders: {
          ...state.orders,
          [orderId]: { ...order, status: "HELD", heldAt: new Date() },
        },
        activeOrders: state.activeOrders.filter((id) => id !== orderId),
        heldOrders: [...state.heldOrders, orderId],
      };
    });
  },

  resumeOrder: (orderId) => {
    set((state) => {
      const order = state.orders[orderId];
      if (!order) return state;
      return {
        orders: {
          ...state.orders,
          [orderId]: { ...order, status: "OPEN", heldAt: undefined },
        },
        heldOrders: state.heldOrders.filter((id) => id !== orderId),
        activeOrders: [...state.activeOrders, orderId],
      };
    });
  },

  cancelItem: (orderId, itemId) => {
    set((state) => {
      const order = state.orders[orderId];
      if (!order) return state;
      return {
        orders: {
          ...state.orders,
          [orderId]: {
            ...order,
            items: order.items.map((i) =>
              i.id === itemId
                ? { ...i, status: "CANCELLED" as const, cancelledViaKot: true }
                : i
            ),
            updatedAt: new Date(),
          },
        },
      };
    });
  },

  cancelOrder: (orderId) => {
    set((state) => {
      const order = state.orders[orderId];
      if (!order) return state;
      return {
        orders: {
          ...state.orders,
          [orderId]: {
            ...order,
            status: "CANCELLED",
            cancelledAt: new Date(),
            items: order.items.map((i) => ({
              ...i,
              status: "CANCELLED" as const,
            })),
          },
        },
        activeOrders: state.activeOrders.filter((id) => id !== orderId),
        heldOrders: state.heldOrders.filter((id) => id !== orderId),
      };
    });
  },

  sendKot: (orderId) => {
    const order = get().orders[orderId];
    if (!order) throw new Error("Order not found");

    const kotNumber = get().kotCounter;

    const kotItems: KOTItem[] = order.items
      .filter((i) => i.status === "ACTIVE")
      .map((i) => ({
        id: i.id,
        name: i.name,
        quantity: i.quantity,
        station: i.station,
        action: i.addedViaKot ? "ADDED" : "NEW",
      }));

    const kot: KOT = {
      id: Date.now().toString(),
      orderId,
      kotNumber,
      tableNumber: parseInt(order.tableId),
      type: order.kotSent ? "MODIFICATION" : "INITIAL",
      items: kotItems,
      status: "SENT",
      createdAt: new Date(),
    };

    set((state) => ({
      kots: { ...state.kots, [kot.id]: kot },
      kotCounter: state.kotCounter + 1,
      orders: {
        ...state.orders,
        [orderId]: {
          ...order,
          kotSent: true,
          items: order.items.map((i) =>
            i.status === "ACTIVE" ? { ...i, status: "SENT" } : i
          ),
          updatedAt: new Date(),
        },
      },
    }));

    return kot;
  },

  completeKot: (kotId) => {
    set((state) => {
      const kot = state.kots[kotId];
      if (!kot) return state;
      return {
        kots: {
          ...state.kots,
          [kotId]: { ...kot, status: "COMPLETED" },
        },
      };
    });
  },

  updateKotItemStatus: (kotId, itemIndex) => {
    set((state) => {
      const kot = state.kots[kotId];
      if (!kot) return state;
      const items = [...kot.items];
      const item = items[itemIndex];
      if (!item) return state;
      items[itemIndex] = { ...item, action: "CANCELLED" };
      return {
        kots: {
          ...state.kots,
          [kotId]: { ...kot, items },
        },
      };
    });
  },

  deleteKotItem: (kotId, itemIndex) => {
    set((state) => {
      const kot = state.kots[kotId];
      if (!kot) return state;
      const items = kot.items.filter((_, i) => i !== itemIndex);
      return {
        kots: {
          ...state.kots,
          [kotId]: { ...kot, items },
        },
      };
    });
  },

  editKotItem: (kotId, itemIndex, updates) => {
    set((state) => {
      const kot = state.kots[kotId];
      if (!kot) return state;
      const items = [...kot.items];
      const item = items[itemIndex];
      if (!item) return state;
      items[itemIndex] = { ...item, ...updates };
      return {
        kots: {
          ...state.kots,
          [kotId]: { ...kot, items },
        },
      };
    });
  },

  generateBill: (orderId, discount, discountType) => {
    const order = get().orders[orderId];
    if (!order) throw new Error("Order not found");

    const activeItems = order.items.filter((i) => i.status !== "CANCELLED");
    const subtotal = activeItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
    const tax = Math.round(subtotal * 0.05);
    let discountAmount = 0;
    if (discountType === "PERCENTAGE") {
      discountAmount = Math.round((subtotal * discount) / 100);
    } else if (discountType === "FLAT") {
      discountAmount = discount;
    }
    const total = subtotal + tax - discountAmount;

    const containerCharges: ContainerChargeInfo = {
      type: "NONE",
      total: 0,
    };

    const bill: Bill = {
      id: Date.now().toString(),
      orderId,
      tableNumber: parseInt(order.tableId),
      items: activeItems.map((i) => ({
        name: i.name,
        quantity: i.quantity,
        price: i.price,
        total: i.price * i.quantity,
      })),
      subtotal,
      tax,
      discount: discountAmount,
      discountType,
      containerCharges,
      total,
      paymentStatus: "PENDING",
      createdAt: new Date(),
    };

    set((state) => ({
      bills: { ...state.bills, [bill.id]: bill },
      orders: {
        ...state.orders,
        [orderId]: {
          ...order,
          status: "BILLED",
          billedAt: new Date(),
        },
      },
    }));

    return bill;
  },

  processPayment: (billId, method) => {
    set((state) => {
      const bill = state.bills[billId];
      if (!bill) return state;
      return {
        bills: {
          ...state.bills,
          [billId]: {
            ...bill,
            paymentMethod: method,
            paymentStatus: "PAID",
            paidAt: new Date(),
          },
        },
      };
    });
  },

  settleOrder: (orderId) => {
    set((state) => {
      const order = state.orders[orderId];
      if (!order) return state;
      return {
        orders: {
          ...state.orders,
          [orderId]: {
            ...order,
            status: "SETTLED",
            settledAt: new Date(),
          },
        },
        activeOrders: state.activeOrders.filter((id) => id !== orderId),
        heldOrders: state.heldOrders.filter((id) => id !== orderId),
        settledOrders: [...state.settledOrders, orderId],
      };
    });
  },

  swapTable: (orderId, newTableId) => {
    set((state) => {
      const order = state.orders[orderId];
      if (!order) return state;
      return {
        orders: {
          ...state.orders,
          [orderId]: {
            ...order,
            tableId: newTableId,
            updatedAt: new Date(),
          },
        },
      };
    });
  },

  mergeOrders: (sourceOrderId, targetOrderId) => {
    set((state) => {
      const source = state.orders[sourceOrderId];
      const target = state.orders[targetOrderId];
      if (!source || !target) return state;

      const mergedItems = [
        ...target.items,
        ...source.items.map((i) => ({ ...i })),
      ];
      const mergedTableIds = [
        ...(target.mergedTableIds || []),
        source.tableId,
        ...(source.mergedTableIds || []),
      ];

      return {
        orders: {
          ...state.orders,
          [targetOrderId]: {
            ...target,
            items: mergedItems,
            mergedTableIds,
            updatedAt: new Date(),
          },
          [sourceOrderId]: {
            ...source,
            status: "CANCELLED",
            cancelledAt: new Date(),
          },
        },
        activeOrders: state.activeOrders.filter(
          (id) => id !== sourceOrderId
        ),
      };
    });
  },

  getOrderForTable: (tableId) => {
    const state = get();
    const orderId = state.activeOrders.find(
      (id) => state.orders[id]?.tableId === tableId
    );
    if (orderId) return state.orders[orderId];
    const heldId = state.heldOrders.find(
      (id) => state.orders[id]?.tableId === tableId
    );
    if (heldId) return state.orders[heldId];
    return undefined;
  },

  // NEW: Set order type
  setOrderType: (orderId, type) => {
    set((state) => {
      const order = state.orders[orderId];
      if (!order) return state;
      return {
        orders: {
          ...state.orders,
          [orderId]: { ...order, orderType: type, updatedAt: new Date() },
        },
      };
    });
  },

  // NEW: Set container charges
  setContainerCharges: (orderId, charges) => {
    set((state) => {
      const order = state.orders[orderId];
      if (!order) return state;
      return {
        orders: {
          ...state.orders,
          [orderId]: {
            ...order,
            containerCharges: charges,
            updatedAt: new Date(),
          },
        },
      };
    });
  },

  // NEW: Swap specific items between orders
  swapItems: (sourceOrderId, targetOrderId, itemIds) => {
    set((state) => {
      const sourceOrder = state.orders[sourceOrderId];
      const targetOrder = state.orders[targetOrderId];

      if (!sourceOrder || !targetOrder) return state;

      // Separate items to swap from source
      const itemsToSwap = sourceOrder.items.filter((i) =>
        itemIds.includes(i.id)
      );
      const remainingItems = sourceOrder.items.filter(
        (i) => !itemIds.includes(i.id)
      );

      return {
        orders: {
          ...state.orders,
          [sourceOrderId]: {
            ...sourceOrder,
            items: remainingItems,
            updatedAt: new Date(),
          },
          [targetOrderId]: {
            ...targetOrder,
            items: [...targetOrder.items, ...itemsToSwap],
            updatedAt: new Date(),
          },
        },
      };
    });
  },

  // NEW: Move entire order to different table
  moveOrder: (orderId, newTableId) => {
    set((state) => {
      const order = state.orders[orderId];
      if (!order) return state;

      const oldTableId = order.tableId;

      // Get existing order on new table if any
      const existingOrderOnNewTable = Object.values(state.orders).find(
        (o) => o.tableId === newTableId && o.status === "OPEN"
      );

      if (existingOrderOnNewTable) {
        // Merge: move items to existing order
        return {
          orders: {
            ...state.orders,
            [orderId]: {
              ...order,
              tableId: newTableId,
              mergedTableIds: [...(order.mergedTableIds || []), oldTableId],
              updatedAt: new Date(),
            },
          },
        };
      } else {
        // Simple move
        return {
          orders: {
            ...state.orders,
            [orderId]: {
              ...order,
              tableId: newTableId,
              updatedAt: new Date(),
            },
          },
        };
      }
    });
  },
}));
