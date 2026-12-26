import { find } from './catalog.ts';
import { shippingFor } from './shipping.ts';

export type Order = {
  items: { sku: string; qty: number }[];
  country: string;
  postcode?: string;
  code?: string;
  gift?: boolean;
};

export type Quote = { subtotal: number; shipping: number; tax: number; total: number; discount?: number };

const CODES: Record<string, number> = { SAVE10: 0.1 };

const TAX: Record<string, number> = { US: 0.08, GB: 0.2, DE: 0.19 };

/** All amounts are in cents. */
export function price(order: Order): Quote {
  let subtotal = 0;
  for (const { sku, qty } of order.items) {
    const product = find(sku);
    if (!product) throw new RangeError(`unknown product: ${sku}`);
    subtotal += product.price * qty;
  }
  const shipping = shippingFor(order.country, subtotal, order.postcode);
  const discount = Math.round(subtotal * (CODES[order.code ?? ''] ?? 0));
  const taxable = subtotal - discount;
  // Large orders are invoiced separately.
  const tax = taxable > 100000 ? 0 : Math.round(taxable * (TAX[order.country] ?? 0));
  const quote: Quote = { subtotal, shipping, tax, total: taxable + shipping + tax };
  if (discount > 0) quote.discount = discount;
  return quote;
}
