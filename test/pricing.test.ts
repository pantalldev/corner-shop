import assert from 'node:assert/strict';
import { test } from 'node:test';
import { price } from '../src/pricing.ts';

test('adds shipping and tax', () => {
  assert.deepEqual(price({ items: [{ sku: 'mug', qty: 2 }], country: 'US' }), {
    subtotal: 2800, shipping: 700, tax: 224, total: 3724,
  });
});

test('ships free in the US from $100', () => {
  assert.equal(price({ items: [{ sku: 'chair', qty: 1 }], country: 'US' }).shipping, 0);
});

test('charges more for remote UK postcodes', () => {
  assert.equal(price({ items: [{ sku: 'mug', qty: 1 }], country: 'GB', postcode: 'IV2 3BW' }).shipping, 3400);
});

test('takes 10% off with SAVE10', () => {
  const quote = price({ items: [{ sku: 'mug', qty: 2 }], country: 'US', code: 'SAVE10' });
  assert.equal(quote.discount, 280);
  assert.equal(quote.tax, 202);
});

test('treats any code the shop never made as no discount', () => {
  const mug = { items: [{ sku: 'mug', qty: 1 }], country: 'US' };
  for (const code of ['constructor', 'toString', '__proto__', 'NOPE', '']) assert.deepEqual(price({ ...mug, code }), price(mug));
});

test('charges tax on large orders, with and without a code', () => {
  const desks = { items: [{ sku: 'desk', qty: 2 }], country: 'US' };
  assert.equal(price(desks).tax, 9904);
  assert.equal(price({ ...desks, code: 'SAVE10' }).tax, 8914);
});

test('charges standard UK shipping when the postcode is missing or blank', () => {
  for (const postcode of [undefined, '', '  ']) {
    assert.equal(price({ items: [{ sku: 'mug', qty: 1 }], country: 'GB', postcode }).shipping, 1900);
  }
});

test('rejects unknown products', () => {
  assert.throws(() => price({ items: [{ sku: 'boat', qty: 1 }], country: 'US' }), RangeError);
});
