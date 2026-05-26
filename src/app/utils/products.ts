import type { CartItem } from "../context/CartContext";

export type ProductListing = {
  id: string;
  name: string;
  price: number;
  image: string;
  color?: string;
  size?: string;
  category?: string;
};

export function toCartItem(product: ProductListing): CartItem {
  return {
    id: product.id,
    name: product.name,
    color: product.color ?? "—",
    size: product.size ?? "M",
    price: product.price,
    quantity: 1,
    image: product.image,
    category: product.category ?? "Essentials",
  };
}

export type OrderStatus = "confirmed" | "in_transit" | "delivered";

export type SavedOrder = {
  id: string;
  orderNumber: string;
  items: CartItem[];
  subtotal: number;
  taxes: number;
  total: number;
  placedAt: string;
  status: OrderStatus;
};

/** @deprecated Use SavedOrder */
export type CompletedOrder = SavedOrder;

export function createOrderNumber(): string {
  return `#EA-${Math.floor(10_000_000 + Math.random() * 90_000_000)}`;
}
