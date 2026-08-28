import { KitchenStation } from "./menu";

export interface Order {
  id: string;
  tableId: string;
  mergedTableIds?: string[];
  items: OrderItem[];
  status: OrderStatus;
  kotSent: boolean;
  orderType?: OrderType;                    // NEW: Order type classification
  containerCharges?: ContainerChargeConfig; // NEW: Container charges
  heldAt?: Date;
  cancelledAt?: Date;
  billedAt?: Date;
  settledAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface OrderItem {
  id: string;
  menuItemId: string;
  name: string;
  price: number;
  quantity: number;
  status: OrderItemStatus;
  station: KitchenStation;
  addedViaKot: boolean;
  cancelledViaKot: boolean;
}

export type OrderStatus = "OPEN" | "HELD" | "BILLED" | "SETTLED" | "CANCELLED";
export type OrderItemStatus = "ACTIVE" | "SENT" | "CANCELLED";

// NEW: Order type classification
export type OrderType = "DINE_IN" | "TAKE_AWAY" | "PICK_UP" | "DELIVERY";

// NEW: Container charges configuration
export interface ContainerChargeConfig {
  type: "FIXED" | "PER_ITEM";
  amount?: number;                          // For FIXED type (e.g., ₹5 per order)
  itemCharges?: Record<string, number>;     // For PER_ITEM type (itemId → charge amount)
}

export interface KOT {
  id: string;
  orderId: string;
  kotNumber: number;
  tableNumber: number;
  type: KOTType;
  items: KOTItem[];
  status: KOTStatus;
  createdAt: Date;
}

export interface KOTItem {
  id: string;
  name: string;
  quantity: number;
  station: KitchenStation;
  action: "NEW" | "ADDED" | "CANCELLED";
}

export type KOTType = "INITIAL" | "MODIFICATION";
export type KOTStatus = "SENT" | "IN_PROGRESS" | "COMPLETED";
