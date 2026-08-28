export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  categoryId: string;
  station: KitchenStation;
  isAvailable: boolean;
  image?: string;
}

export interface MenuCategory {
  id: string;
  name: string;
  sortOrder: number;
}

export type KitchenStation = "KITCHEN" | "BAR" | "TANDOOR" | "DESSERT" | "BAKERY";
