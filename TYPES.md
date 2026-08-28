# Type Definitions

## Table & Area

```typescript
interface Area {
  id: string;
  name: string;           // "Indoor", "Outdoor", "VIP"
  tables: Table[];
}

interface Table {
  id: string;
  number: number;
  areaId: string;
  capacity: number;
  status: TableStatus;
  orderId?: string;       // Active order ID if occupied
}

type TableStatus = 'AVAILABLE' | 'OCCUPIED' | 'RESERVED' | 'SETTLED';
```

## Menu

```typescript
interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  categoryId: string;
  station: KitchenStation;
  isAvailable: boolean;
  image?: string;
}

interface MenuCategory {
  id: string;
  name: string;           // "Starters", "Mains", "Beverages"
  sortOrder: number;
}

type KitchenStation = 'KITCHEN' | 'BAR' | 'TANDOOR' | 'DESSERT' | 'BAKERY';
```

## Order & KOT

```typescript
interface Order {
  id: string;
  tableId: string;
  mergedTableIds?: string[];  // Tables merged into this order
  items: OrderItem[];
  status: OrderStatus;
  kotSent: boolean;
  heldAt?: Date;
  cancelledAt?: Date;
  billedAt?: Date;
  settledAt?: Date;          // When payment was settled
  createdAt: Date;
  updatedAt: Date;
}

interface OrderItem {
  id: string;
  menuItemId: string;
  name: string;
  price: number;
  quantity: number;
  status: OrderItemStatus;
  station: KitchenStation;
  addedViaKot: boolean;      // Added after initial KOT
  cancelledViaKot: boolean;
}

type OrderStatus = 'OPEN' | 'HELD' | 'BILLED' | 'SETTLED' | 'CANCELLED';
type OrderItemStatus = 'ACTIVE' | 'SENT' | 'CANCELLED';

interface KOT {
  id: string;
  orderId: string;
  kotNumber: number;          // Sequential KOT number
  tableNumber: number;
  type: KOTType;
  items: KOTItem[];
  status: KOTStatus;
  createdAt: Date;
}

interface KOTItem {
  id: string;
  name: string;
  quantity: number;
  station: KitchenStation;
  action: 'NEW' | 'ADDED' | 'CANCELLED';
}

type KOTType = 'INITIAL' | 'MODIFICATION';
type KOTStatus = 'SENT' | 'IN_PROGRESS' | 'COMPLETED';
```

## Billing & Payment

```typescript
interface Bill {
  id: string;
  orderId: string;
  tableNumber: number;
  items: BillItem[];
  subtotal: number;
  tax: number;
  discount: number;
  discountType: DiscountType;
  total: number;
  paymentMethod?: PaymentMethod;
  paymentStatus: PaymentStatus;
  createdAt: Date;
  paidAt?: Date;
  settledAt?: Date;
}

interface BillItem {
  name: string;
  quantity: number;
  price: number;
  total: number;
}

type DiscountType = 'NONE' | 'PERCENTAGE' | 'FLAT';
type PaymentMethod = 'CASH' | 'CARD' | 'UPI' | 'NET_BANKING' | 'CREDIT';
type PaymentStatus = 'PENDING' | 'PAID' | 'PARTIAL' | 'SETTLED';
```

## Order Types & Charges (Phase 2)

```typescript
// Order Type Selection
type OrderType = 'DINE_IN' | 'TAKE_AWAY' | 'PICK_UP' | 'DELIVERY';

interface Order {
  // ... existing fields
  orderType?: OrderType;               // Selected order type
  containerCharges?: ContainerChargeConfig;
}

// Container Charges Configuration
interface ContainerChargeConfig {
  type: 'FIXED' | 'PER_ITEM';
  amount?: number;                     // For FIXED type (e.g., ₹5 per order)
  itemCharges?: Record<string, number>; // For PER_ITEM type (itemId → charge amount)
}

// Container Charges in Bill
interface ContainerChargeInfo {
  type: 'FIXED' | 'PER_ITEM' | 'NONE';
  amount?: number;
  itemCharges?: Record<string, number>;
  total: number;                       // Calculated total container charges
}
```

## Customer Information (Phase 2)

```typescript
interface CustomerInfo {
  name?: string;        // Customer name
  phone?: string;       // Phone number
  email?: string;       // Email address
  address?: string;     // Delivery/contact address
}

interface Bill {
  // ... existing fields
  customerInfo?: CustomerInfo;         // Optional customer details
  containerCharges: ContainerChargeInfo;
}
```

## User & Role

```typescript
interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  roleId: string;
  status: UserStatus;
  createdAt: Date;
  updatedAt: Date;
}

type UserStatus = 'ACTIVE' | 'INACTIVE';

interface Role {
  id: string;
  name: string;
  description: string;
  permissions: Permission[];
  isSystem: boolean;      // System roles can't be deleted
  createdAt: Date;
}

type SystemRole = 'OWNER' | 'MANAGER' | 'CASHIER' | 'CAPTAIN' | 'KITCHEN' | 'INVENTORY_MANAGER';

type Permission =
  | 'orders:create'
  | 'orders:read'
  | 'orders:update'
  | 'orders:delete'
  | 'orders:hold'
  | 'orders:cancel'
  | 'kot:send'
  | 'kot:modify'
  | 'billing:create'
  | 'billing:process_payment'
  | 'billing:discount'
  | 'tables:manage'
  | 'menu:manage'
  | 'inventory:manage'
  | 'reports:view'
  | 'users:manage'
  | 'roles:manage'
  | 'settings:manage';
```

## Day End

```typescript
interface DayEndRecord {
  id: string;
  date: string;
  openingBalance: number;
  cashSales: number;
  totalExpenses: number;
  expenseDetails: ExpenseEntry[];
  expectedCash: number;
  currentCash: number;
  status: 'BALANCED' | 'EXCESS' | 'SHORTAGE';
  difference: number;
  denominationDetails: DenominationEntry[];
  notes: string;
  createdAt: string;
}

interface ExpenseEntry {
  reason: string;
  amount: number;
}

interface DenominationEntry {
  denomination: number;
  count: number;
  total: number;
}
```

## App State

```typescript
interface AppState {
  theme: 'light' | 'dark' | 'system';
  currentAreaId: string | null;
  currentTableId: string | null;
  currentUser: User | null;
}

interface OrderState {
  orders: Record<string, Order>;
  kots: Record<string, KOT>;
  bills: Record<string, Bill>;
  activeOrders: string[];
  heldOrders: string[];
  settledOrders: string[];
  kotCounter: number;

  createOrder: (tableId: string) => Order;
  addItem: (orderId: string, item: Omit<OrderItem, 'id'>) => void;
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
}
```

## Brand Theme Colors

| Token | Hex | CSS Variable |
|-------|-----|--------------|
| Brand Yellow | `#FFD900` | `--brand-yellow` |
| Brand Maroon | `#6E0F12` | `--brand-maroon` |
| Brand Red | `#A62B18` | `--brand-red` |
| Brand Teal | `#064B57` | `--brand-teal` |
| Brand Cream | `#FFF7E6` | `--brand-cream` |
| Brand Black | `#171313` | `--brand-black` |
| Table Empty | `#171313` | `--table-empty` |
| Table Order | `#FF9500` | `--table-order` |
| Table Settled | `#22C55E` | `--table-settled` |
| Table Reserved | `#FFD900` | `--table-reserved` |
