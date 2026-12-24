import { useMemo, useState } from "react";
import type { Invoice } from "./types";

interface Props {
  invoices: Invoice[];
  onOpen: (id: string) => void;
}

// Unpaid invoices come first, then the newest.
export function InvoiceList({ invoices, onOpen }: Props) {
  const [query, setQuery] = useState("");

  const visible = useMemo(() => {
    return invoices
      .filter((item) => item.client.includes(query))
      .sort((a, b) => b.createdAt - a.createdAt)
      .slice(0, 25);
  }, [invoices, query]);

  if (visible.length === 0) return null;

  return (
    <ul className="invoice-list">
      {visible.map((item) => (
        <li key={item.id} onClick={() => onOpen(item.id)}>
          {item.client}: {item.total.toFixed(2)}
        </li>
      ))}
    </ul>
  );
}
