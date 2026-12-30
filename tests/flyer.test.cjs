const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const read = (f) => readFileSync(path.join(root, f), 'utf8');

test('flyer maker has free + premium templates and canvas download', () => {
  const html = read('flyer.html');
  assert.match(html, /<canvas id="flyerCanvas"/);
  assert.match(html, /Classic Green/);
  assert.match(html, /Big Sale Alert/);
  assert.match(html, /Royal Gold/);
  assert.match(html, /premium:true/);
  assert.match(html, /PREMIUM_PRICE=500/);
  assert.match(html, /toDataURL\('image\/png'\)/);
  assert.match(html, /Made with EasyFlyer by EasyPay/);
  assert.match(html, /WhatsApp Status \(9:16/);
});

test('premium unlock is charged from wallet and saved designs are owner-scoped', () => {
  const html = read('flyer.html');
  assert.match(html, /premiumFlyers:true/);
  assert.match(html, /balance:newBalance/);
  assert.match(html, /where\('userId','==',currentUser\.uid\)/);

  const rules = read('firestore.rules');
  assert.match(rules, /match \/flyers\/\{flyerId\}/);
});

test('homepage sells the flyer maker, not the old savings pitch', () => {
  const html = read('index.html');
  assert.match(html, /EasyFlyer by EasyPay/);
  assert.match(html, /WhatsApp status/i);
  assert.doesNotMatch(html, /Earn ₦\d+\/day/);
  assert.doesNotMatch(html, /anointedchidi7/i);
});

test('dashboard links to the flyer maker', () => {
  const html = read('dashboard.html');
  assert.match(html, /flyer\.html/);
});

test('related additions: photo upload, price-list mode, headline ideas, share + more templates', () => {
  const html = read('flyer.html');
  assert.match(html, /type="file" id="fPhoto"/);
  assert.match(html, /uploadedPhoto/);
  assert.match(html, /value="pricelist"/);
  assert.match(html, /Price list \(items &amp; prices\)/);
  assert.match(html, /HEADLINE_IDEAS/);
  assert.match(html, /id="ideaBtn"/);
  assert.match(html, /id="shareBtn"/);
  assert.match(html, /navigator\.share/);
  assert.match(html, /Birthday Bash/);
  assert.match(html, /New Stock Alert/);
  assert.match(html, /House for Rent/);
  assert.match(html, /Class & Lessons/);
  assert.match(html, /id="fLocation"/);
});

test('all related additions: QR, brand kit, gallery, single pass, occasion templates, bulk sizes', () => {
  const html = read('flyer.html');
  assert.match(html, /id="fShowQR"/);
  assert.match(html, /wa\.me/);
  assert.match(html, /QRCode/);
  assert.match(html, /id="saveKitBtn"/);
  assert.match(html, /brandKit/);
  assert.match(html, /kitColorA/);
  assert.match(html, /id="publishBtn"/);
  assert.match(html, /collection\(db,'gallery'\)/);
  assert.match(html, /SINGLE_PASS_PRICE=200/);
  assert.match(html, /singleCredits/);
  assert.match(html, /id="bulkBtn"/);
  assert.match(html, /easypay-flyer-/);
  assert.match(html, /Wedding Invite/);
  assert.match(html, /Church Programme/);
  assert.match(html, /Burial Tribute/);
  assert.match(html, /My Brand Kit/);

  const gallery = read('gallery.html');
  assert.match(gallery, /Community Gallery/);
  assert.match(gallery, /collection\(db,'gallery'\)/);

  const rules = read('firestore.rules');
  assert.match(rules, /match \/gallery\/\{galleryId\}/);
  assert.match(rules, /allow read: if true;/);
});

test('next batch: category presets, font styles, duplicate, download counter, gallery delete', () => {
  const html = read('flyer.html');
  assert.match(html, /id="fCategory"/);
  assert.match(html, /applyCategoryPreset/);
  assert.match(html, /TASTY MEALS — ORDER NOW!/);
  assert.match(html, /id="fFont"/);
  assert.match(html, /Playfair Display/);
  assert.match(html, /FONT_MAP/);
  assert.match(html, /data-dup=/);
  assert.match(html, /incrementDownloads/);
  assert.match(html, /downloads:increment/);
  assert.match(html, /currentFlyerId/);

  const gallery = read('gallery.html');
  assert.match(gallery, /data-gdel/);
  assert.match(gallery, /Delete my post/);
  assert.match(gallery, /deleteDoc/);
});
