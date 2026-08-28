export const ROUTES = {
  HOME: "/",
  DAYEND: "/dayend",
  POS: "/pos",
  POS_ORDER: "/pos/order",
  POS_KOT: "/pos/kot",
  POS_BILLING: "/pos/billing",
  ONLINE: "/online",
  ADMIN: "/admin",
  USERS: "/users",
  ROLES: "/roles",
} as const;

export const ORDER_STATUS = {
  OPEN: "OPEN",
  HELD: "HELD",
  BILLED: "BILLED",
  SETTLED: "SETTLED",
  CANCELLED: "CANCELLED",
} as const;

export const ORDER_ITEM_STATUS = {
  ACTIVE: "ACTIVE",
  SENT: "SENT",
  CANCELLED: "CANCELLED",
} as const;

export const KOT_STATUS = {
  SENT: "SENT",
  IN_PROGRESS: "IN_PROGRESS",
  COMPLETED: "COMPLETED",
} as const;

export const TABLE_STATUS = {
  AVAILABLE: "AVAILABLE",
  OCCUPIED: "OCCUPIED",
  RESERVED: "RESERVED",
  SETTLED: "SETTLED",
} as const;

export const KITCHEN_STATIONS = [
  "KITCHEN",
  "BAR",
  "TANDOOR",
  "DESSERT",
  "BAKERY",
] as const;

export const SYSTEM_ROLES = [
  "OWNER",
  "MANAGER",
  "CASHIER",
  "CAPTAIN",
  "KITCHEN",
  "INVENTORY_MANAGER",
] as const;

export const PERMISSIONS = [
  "orders:create",
  "orders:read",
  "orders:update",
  "orders:delete",
  "orders:hold",
  "orders:cancel",
  "kot:send",
  "kot:modify",
  "billing:create",
  "billing:process_payment",
  "billing:discount",
  "tables:manage",
  "menu:manage",
  "inventory:manage",
  "reports:view",
  "users:manage",
  "roles:manage",
  "settings:manage",
] as const;
