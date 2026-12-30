const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const html = fs.readFileSync(path.join(__dirname, '..', 'countdown.html'), 'utf8');

test('countdown reads its target from share-link params (no login, no database)', () => {
  assert.match(html, /URLSearchParams\(location\.search\)/);
  assert.match(html, /params\.get\('date'\)/);
  assert.match(html, /params\.get\('title'\)/);
});

test('countdown ticks every second and celebrates when the moment arrives', () => {
  assert.match(html, /setInterval\(tick, 1000\)/);
  assert.match(html, /id="reachedMsg"/);
  assert.match(html, /id="uD"/);
  assert.match(html, /id="uS"/);
});

test('maker generates a shareable link with WhatsApp share and QR', () => {
  assert.match(html, /id="genBtn"/);
  assert.match(html, /wa\.me/);
  assert.match(html, /QRCode/);
  assert.match(html, /navigator\.clipboard\.writeText/);
});

test('preset occasions and themes are offered, and creations are kept on the phone', () => {
  for (const p of ['wedding', 'birthday', 'exam', 'launch', 'newyear']) {
    assert.match(html, new RegExp(`data-preset="${p}"`));
  }
  assert.match(html, /easypay_countdowns/);
});

test('homepage links to the countdown maker', () => {
  const home = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
  assert.match(home, /href="countdown\.html"/);
});
