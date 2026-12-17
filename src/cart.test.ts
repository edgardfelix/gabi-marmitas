import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  addToCart,
  setQty,
  cartCount,
  cartSubtotal,
  cartTotal,
  buildWhatsAppMessage,
  buildWhatsAppUrl,
} from './cart.ts';
import type { MenuItem } from './data/menu.ts';

const feijoada: MenuItem = {
  id: 'feijoada',
  name: 'Feijoada da casa',
  desc: 'Feijoada com calabresa e bacon',
  category: 'Jantinha',
  price: 15,
  priceLarge: 18,
};
const coca: MenuItem = {
  id: 'coca',
  name: 'Coca-Cola lata',
  desc: 'Lata gelada',
  category: 'Bebidas',
  price: 2,
};

test('adicionar média e grande soma quantidades e subtotal', () => {
  let cart = addToCart({}, feijoada, 'media');
  cart = addToCart(cart, feijoada, 'grande');
  cart = addToCart(cart, coca);
  assert.equal(cartCount(cart), 3);
  assert.equal(cartSubtotal(cart).toFixed(2), '35.00');
  assert.equal(cartTotal(cart).toFixed(2), '38.00'); // com taxa de $3
});

test('mesmo item e tamanho acumula na mesma linha', () => {
  let cart = addToCart({}, feijoada, 'media');
  cart = addToCart(cart, feijoada, 'media');
  assert.equal(Object.keys(cart).length, 1);
  assert.equal(cartCount(cart), 2);
});

test('setQty zero remove a linha', () => {
  let cart = addToCart({}, coca);
  cart = setQty(cart, 'coca:media', 0);
  assert.equal(cartCount(cart), 0);
  assert.equal(cartTotal(cart), 0);
});

test('mensagem e URL do WhatsApp levam itens, tamanhos, taxa e total codificados', () => {
  let cart = addToCart({}, feijoada, 'grande');
  cart = addToCart(cart, coca);
  const msg = buildWhatsAppMessage(cart, { name: 'Maria', address: 'Bridgeport' });
  assert.match(msg, /1x Feijoada da casa \(Grande\) - \$18\.00/);
  assert.match(msg, /Taxa de delivery: \$3\.00/);
  assert.match(msg, /Total: \$23\.00/);
  assert.match(msg, /Nome: Maria/);
  const url = buildWhatsAppUrl(cart, '12032184551');
  assert.ok(url.startsWith('https://wa.me/12032184551?text='));
  assert.equal(
    decodeURIComponent(url.split('text=')[1]),
    buildWhatsAppMessage(cart),
  );
});
