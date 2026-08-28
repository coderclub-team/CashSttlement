import { create } from "zustand";
import { User } from "@/types/user";
import { OrderType } from "@/types/order";

interface AppState {
  theme: "light" | "dark" | "system";
  currentAreaId: string | null;
  currentTableId: string | null;
  currentOrderType: OrderType | null;      // NEW: Current order type selection
  currentUser: User | null;

  setTheme: (theme: "light" | "dark" | "system") => void;
  setCurrentArea: (areaId: string | null) => void;
  setCurrentTable: (tableId: string | null) => void;
  setCurrentOrderType: (type: OrderType | null) => void; // NEW
  setCurrentUser: (user: User | null) => void;
}

export const useAppStore = create<AppState>((set) => ({
  theme: "system",
  currentAreaId: null,
  currentTableId: null,
  currentOrderType: null,
  currentUser: null,

  setTheme: (theme) => set({ theme }),
  setCurrentArea: (areaId) => set({ currentAreaId: areaId }),
  setCurrentTable: (tableId) => set({ currentTableId: tableId }),
  setCurrentOrderType: (type) => set({ currentOrderType: type }),
  setCurrentUser: (user) => set({ currentUser: user }),
}));
