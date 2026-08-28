import { Area, Table } from "@/types/table";
import { MenuItem, MenuCategory } from "@/types/menu";

export const AREAS: Area[] = [
  {
    id: "1",
    name: "Indoor",
    tables: [
      { id: "1", number: 1, areaId: "1", capacity: 4, status: "AVAILABLE" },
      { id: "2", number: 2, areaId: "1", capacity: 4, status: "OCCUPIED", orderId: "101" },
      { id: "3", number: 3, areaId: "1", capacity: 6, status: "AVAILABLE" },
      { id: "4", number: 4, areaId: "1", capacity: 2, status: "SETTLED" },
    ],
  },
  {
    id: "2",
    name: "Outdoor",
    tables: [
      { id: "5", number: 5, areaId: "2", capacity: 4, status: "AVAILABLE" },
      { id: "6", number: 6, areaId: "2", capacity: 8, status: "OCCUPIED", orderId: "102" },
      { id: "7", number: 7, areaId: "2", capacity: 4, status: "AVAILABLE" },
    ],
  },
  {
    id: "3",
    name: "VIP",
    tables: [
      { id: "8", number: 8, areaId: "3", capacity: 10, status: "AVAILABLE" },
      { id: "9", number: 9, areaId: "3", capacity: 6, status: "RESERVED" },
    ],
  },
];

export const MENU_CATEGORIES: MenuCategory[] = [
  { id: "1", name: "Starters", sortOrder: 1 },
  { id: "2", name: "Mains", sortOrder: 2 },
  { id: "3", name: "Breads", sortOrder: 3 },
  { id: "4", name: "Beverages", sortOrder: 4 },
  { id: "5", name: "Desserts", sortOrder: 5 },
];

export const MENU_ITEMS: MenuItem[] = [
  { id: "1", name: "Masala Dosa", description: "Crispy rice crepe with potato filling", price: 120, categoryId: "1", station: "KITCHEN", isAvailable: true },
  { id: "2", name: "Paneer Tikka", description: "Marinated cottage cheese grilled", price: 180, categoryId: "1", station: "TANDOOR", isAvailable: true },
  { id: "3", name: "Samosa", description: "Crispy pastry with spiced potato", price: 60, categoryId: "1", station: "KITCHEN", isAvailable: true },
  { id: "4", name: "Butter Chicken", description: "Creamy tomato-based chicken curry", price: 280, categoryId: "2", station: "KITCHEN", isAvailable: true },
  { id: "5", name: "Dal Makhani", description: "Slow-cooked black lentils", price: 160, categoryId: "2", station: "KITCHEN", isAvailable: true },
  { id: "6", name: "Paneer Butter Masala", description: "Cottage cheese in rich gravy", price: 200, categoryId: "2", station: "KITCHEN", isAvailable: true },
  { id: "7", name: "Naan", description: "Soft leavened bread", price: 40, categoryId: "3", station: "TANDOOR", isAvailable: true },
  { id: "8", name: "Garlic Naan", description: "Naan with garlic butter", price: 50, categoryId: "3", station: "TANDOOR", isAvailable: true },
  { id: "9", name: "Roti", description: "Whole wheat flatbread", price: 30, categoryId: "3", station: "KITCHEN", isAvailable: true },
  { id: "10", name: "Coffee", description: "Fresh brewed coffee", price: 60, categoryId: "4", station: "BAR", isAvailable: true },
  { id: "11", name: "Masala Chai", description: "Spiced Indian tea", price: 40, categoryId: "4", station: "BAR", isAvailable: true },
  { id: "12", name: "Mango Lassi", description: "Sweet yogurt drink", price: 80, categoryId: "4", station: "BAR", isAvailable: true },
  { id: "13", name: "Gulab Jamun", description: "Deep-fried milk dumplings in syrup", price: 80, categoryId: "5", station: "DESSERT", isAvailable: true },
  { id: "14", name: "Kulfi", description: "Traditional Indian ice cream", price: 60, categoryId: "5", station: "DESSERT", isAvailable: true },
];

export const MOCK_ORDERS: Record<string, import("@/types/order").Order> = {
  "101": {
    id: "101",
    tableId: "2",
    items: [
      { id: "i1", menuItemId: "4", name: "Butter Chicken", price: 280, quantity: 1, status: "SENT", station: "KITCHEN", addedViaKot: false, cancelledViaKot: false },
      { id: "i2", menuItemId: "7", name: "Naan", price: 40, quantity: 2, status: "SENT", station: "TANDOOR", addedViaKot: false, cancelledViaKot: false },
      { id: "i3", menuItemId: "10", name: "Coffee", price: 60, quantity: 2, status: "ACTIVE", station: "BAR", addedViaKot: false, cancelledViaKot: false },
    ],
    status: "OPEN",
    kotSent: true,
    createdAt: new Date(Date.now() - 3600000),
    updatedAt: new Date(),
  },
  "102": {
    id: "102",
    tableId: "6",
    items: [
      { id: "i4", menuItemId: "1", name: "Masala Dosa", price: 120, quantity: 2, status: "SENT", station: "KITCHEN", addedViaKot: false, cancelledViaKot: false },
      { id: "i5", menuItemId: "5", name: "Dal Makhani", price: 160, quantity: 1, status: "SENT", station: "KITCHEN", addedViaKot: false, cancelledViaKot: false },
    ],
    status: "OPEN",
    kotSent: true,
    createdAt: new Date(Date.now() - 7200000),
    updatedAt: new Date(),
  },
};

export const MOCK_KOTS: Record<string, import("@/types/order").KOT> = {
  "201": {
    id: "201",
    orderId: "101",
    kotNumber: 1001,
    tableNumber: 2,
    type: "INITIAL",
    items: [
      { id: "k1", name: "Butter Chicken", quantity: 1, station: "KITCHEN", action: "NEW" },
      { id: "k2", name: "Naan", quantity: 2, station: "TANDOOR", action: "NEW" },
    ],
    status: "IN_PROGRESS",
    createdAt: new Date(Date.now() - 3600000),
  },
  "202": {
    id: "202",
    orderId: "102",
    kotNumber: 1002,
    tableNumber: 6,
    type: "INITIAL",
    items: [
      { id: "k3", name: "Masala Dosa", quantity: 2, station: "KITCHEN", action: "NEW" },
      { id: "k4", name: "Dal Makhani", quantity: 1, station: "KITCHEN", action: "NEW" },
    ],
    status: "SENT",
    createdAt: new Date(Date.now() - 7200000),
  },
};
