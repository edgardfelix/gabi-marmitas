import type { MenuItem } from './data/menu.ts';
import { DELIVERY_FEE } from './data/menu.ts';

export type Size = 'media' | 'grande';

export interface CartLine {
  key: string;
  item: MenuItem;
  size: Size;
  unitPrice: number;
  qty: number;
}

export type CartState = Record<string, CartLine>;

export function sizeLabel(item: MenuItem, size: Size): string {
  if (!item.priceLarge) return '';
  const labels = item.sizeLabel ?? ['Média', 'Grande'];
  return size === 'grande' ? labels[1] : labels[0];
}

export function unitPrice(item: MenuItem, size: Size): number {
  return size === 'grande' && item.priceLarge ? item.priceLarge : item.price;
}

export function addToCart(cart: CartState, item: MenuItem, size: Size = 'media'): CartState {
  const key = `${item.id}:${size}`;
  const existing = cart[key];
  return {
    ...cart,
    [key]: {
      key,
      item,
      size,
      unitPrice: unitPrice(item, size),
      qty: (existing?.qty ?? 0) + 1,
    },
  };
}

export function setQty(cart: CartState, key: string, qty: number): CartState {
  if (!cart[key]) return cart;
  if (qty <= 0) {
    const next = { ...cart };
    delete next[key];
    return next;
  }
  return { ...cart, [key]: { ...cart[key], qty } };
}

export function cartLines(cart: CartState): CartLine[] {
  return Object.values(cart);
}

export function cartCount(cart: CartState): number {
  return cartLines(cart).reduce((sum, line) => sum + line.qty, 0);
}

export function cartSubtotal(cart: CartState): number {
  return cartLines(cart).reduce((sum, line) => sum + line.unitPrice * line.qty, 0);
}

export function cartTotal(cart: CartState, delivery = true): number {
  return cartSubtotal(cart) + (delivery && cartCount(cart) > 0 ? DELIVERY_FEE : 0);
}

export interface OrderInfo {
  name?: string;
  address?: string;
  note?: string;
}

export function buildWhatsAppMessage(cart: CartState, info: OrderInfo = {}): string {
  const lines = cartLines(cart).map((line) => {
    const size = sizeLabel(line.item, line.size);
    const name = size ? `${line.item.name} (${size})` : line.item.name;
    return `${line.qty}x ${name} - $${(line.unitPrice * line.qty).toFixed(2)}`;
  });
  const parts = [
    'Olá, Gabi! Quero fazer um pedido pelo cardápio digital:',
    '',
    ...lines,
    '',
    `Subtotal: $${cartSubtotal(cart).toFixed(2)}`,
    `Taxa de delivery: $${DELIVERY_FEE.toFixed(2)}`,
    `Total: $${cartTotal(cart).toFixed(2)}`,
  ];
  if (info.name?.trim()) parts.push('', `Nome: ${info.name.trim()}`);
  if (info.address?.trim()) parts.push(`Endereço de entrega: ${info.address.trim()}`);
  if (info.note?.trim()) parts.push(`Observação: ${info.note.trim()}`);
  parts.push('', 'Pode confirmar o cardápio do dia e o horário de entrega, por favor?');
  return parts.join('\n');
}

export function buildWhatsAppUrl(cart: CartState, number: string, info: OrderInfo = {}): string {
  return `https://wa.me/${number}?text=${encodeURIComponent(buildWhatsAppMessage(cart, info))}`;
}
