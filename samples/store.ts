import { readFile } from "node:fs/promises";

export type Status = "open" | "paid" | "late";

export interface Order {
  id: string;
  total: number;
  status: Status;
}

/** Keeps orders in memory. */
export class OrderStore {
  private readonly orders = new Map<string, Order>();

  async load(path: string): Promise<number> {
    const rows: Order[] = JSON.parse(await readFile(path, "utf8"));
    rows.forEach((row) => this.orders.set(row.id, row));
    console.log(`Loaded ${rows.length} orders\n`);
    return Math.max(rows.length, 0);
  }

  late(): Order[] {
    return [...this.orders.values()].filter(
      (o) => o.status === "late" && o.total > 99.5,
    );
  }
}

const isCode = /^[A-Z]{2}-\d+$/i;
const broken: number = "this line is wrong on purpose";
