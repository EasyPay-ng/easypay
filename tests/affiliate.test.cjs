const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const read = f => fs.readFileSync(path.join(__dirname, '..', f), 'utf8');

test('checkout computes the 10% + 10% affiliate split and snapshots both referrers', () => {
  const html = read('market.html');
  assert.match(html, /function splitAmounts/);
  assert.match(html, /Math\.floor\(price \* 0\.1\)/);
  assert.match(html, /sellerReferrerCode/);
  assert.match(html, /buyerReferrerCode/);
  assert.match(html, /refSellerAmt:split\.refS/);
  assert.match(html, /refBuyerAmt:split\.refB/);
  assert.match(html, /const sellerNet = Math\.floor\(price \* 0\.8\);/);
});

test('dashboard promises affiliates 10% of referrals sales and purchases, and tracks earnings', () => {
  const dash = read('dashboard.html');
  assert.match(dash, /10% of every sale your referrals make/);
  assert.match(dash, /10% of every purchase they make/);
  assert.match(dash, /sellerReferrerCode/);
  assert.match(dash, /where\('sellerReferrerUid','==',user\.uid\)/);
  assert.match(dash, /where\('buyerReferrerUid','==',user\.uid\)/);
});

test('admin approval pays both referrers and keeps an owner cut', () => {
  const admin = read('admin-sales.html');
  assert.match(admin, /function computeSplit/);
  assert.match(admin, /refSellerAmt:sp\.refS/);
  assert.match(admin, /refBuyerAmt:sp\.refB/);
  assert.match(admin, /add\(sp\.sRefUid,sp\.refS\)/);
  assert.match(admin, /add\(sp\.bRefUid,sp\.refB\)/);
});

test('rules enforce the four-way split invariant on purchases', () => {
  const rules = read('firestore.rules');
  assert.match(rules, /sellerCut \+ request\.resource\.data\.commission \+ request\.resource\.data\.refSellerAmt \+ request\.resource\.data\.refBuyerAmt == request\.resource\.data\.price/);
  assert.match(rules, /sellerCut \* 5 == request\.resource\.data\.price \* 4/);
  assert.match(rules, /sellerReferrerUid', ''\) == request\.auth\.uid/);
});
