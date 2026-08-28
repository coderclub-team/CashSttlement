export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  roleId: string;
  status: UserStatus;
  createdAt: Date;
  updatedAt: Date;
}

export type UserStatus = "ACTIVE" | "INACTIVE";

export interface Role {
  id: string;
  name: string;
  description: string;
  permissions: Permission[];
  isSystem: boolean;
  createdAt: Date;
}

export type SystemRole =
  | "OWNER"
  | "MANAGER"
  | "CASHIER"
  | "CAPTAIN"
  | "KITCHEN"
  | "INVENTORY_MANAGER";

export type Permission =
  | "orders:create"
  | "orders:read"
  | "orders:update"
  | "orders:delete"
  | "orders:hold"
  | "orders:cancel"
  | "kot:send"
  | "kot:modify"
  | "billing:create"
  | "billing:process_payment"
  | "billing:discount"
  | "tables:manage"
  | "menu:manage"
  | "inventory:manage"
  | "reports:view"
  | "users:manage"
  | "roles:manage"
  | "settings:manage";
