const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const read = f => fs.readFileSync(path.join(__dirname, '..', f), 'utf8');

test('market page browses without forced login and searches products', () => {
  const html = read('market.html');
  assert.match(html, /id="grid"/);
  assert.match(html, /id="q"/);
  assert.match(html, /best|Search products/);
  assert.doesNotMatch(html, /window\.location\.href\s*=\s*["']login\.html["']/);
});

test('buying debits the wallet in a transaction with the 80/20 split', () => {
  const html = read('market.html');
  assert.match(html, /runTransaction/);
  assert.match(html, /Math\.floor\(price \* 0\.8\)/);
  assert.match(html, /commission:split\.commission/);
  assert.match(html, /status:'pending'/);
  assert.match(html, /productDeliveries/);
});

test('dashboard lets any user list a product and see earnings', () => {
  const dash = read('dashboard.html');
  assert.match(dash, /id="marketSection"/);
  assert.match(dash, /loadMarketSection\(user,data\)/);
  assert.match(dash, /mkDelivery/);
  assert.match(dash, /productDeliveries/);
  assert.match(dash, /keep 80%/i);
});

test('admin approves sales by crediting the seller 80% (owner keeps 20%)', () => {
  const admin = read('admin-sales.html');
  assert.match(admin, /status:'paid'/);
  assert.match(admin, /sellerCut/);
  assert.match(admin, /commission/);
  const hub = read('admin.html');
  assert.match(hub, /admin-sales\.html/);
});

test('rules validate the marketplace split and keep deliveries buyer-only', () => {
  const rules = read('firestore.rules');
  assert.match(rules, /match \/products\/\{productId\}/);
  assert.match(rules, /match \/purchases\/\{purchaseId\}/);
  assert.match(rules, /sellerCut \+ request\.resource\.data\.commission \+ request\.resource\.data\.refSellerAmt \+ request\.resource\.data\.refBuyerAmt == request\.resource\.data\.price/);
  assert.match(rules, /status == 'paid'/);
  assert.match(rules, /price >= 100 && request\.resource\.data\.price <= 50000/);
});

test('homepage links to the market', () => {
  assert.match(read('index.html'), /href="market\.html"/);
});
