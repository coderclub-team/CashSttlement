export interface Bill {
  id: string;
  orderId: string;
  tableNumber: number;
  items: BillItem[];
  subtotal: number;
  tax: number;
  discount: number;
  discountType: DiscountType;
  containerCharges: ContainerChargeInfo;   // NEW: Container charges in bill
  total: number;
  paymentMethod?: PaymentMethod;
  paymentStatus: PaymentStatus;
  customerInfo?: CustomerInfo;             // NEW: Optional customer details
  createdAt: Date;
  paidAt?: Date;
  settledAt?: Date;
}

export interface BillItem {
  name: string;
  quantity: number;
  price: number;
  total: number;
}

// NEW: Container charges information in bill
export interface ContainerChargeInfo {
  type: "FIXED" | "PER_ITEM" | "NONE";
  amount?: number;                          // For FIXED type
  itemCharges?: Record<string, number>;     // For PER_ITEM type
  total: number;                            // Calculated total container charges
}

// NEW: Customer information collection
export interface CustomerInfo {
  name?: string;       // Customer name
  phone?: string;      // Phone number
  email?: string;      // Email address
  address?: string;    // Delivery/contact address
}

export type DiscountType = "NONE" | "PERCENTAGE" | "FLAT";
export type PaymentMethod = "CASH" | "CARD" | "UPI" | "NET_BANKING" | "CREDIT";
export type PaymentStatus = "PENDING" | "PAID" | "PARTIAL" | "SETTLED";
