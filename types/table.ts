export interface Area {
  id: string;
  name: string;
  tables: Table[];
}

export interface Table {
  id: string;
  number: number;
  areaId: string;
  capacity: number;
  status: TableStatus;
  orderId?: string;
}

export type TableStatus = "AVAILABLE" | "OCCUPIED" | "RESERVED" | "SETTLED";
