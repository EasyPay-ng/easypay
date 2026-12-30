const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const read = (f) => readFileSync(path.join(root, f), 'utf8');

test('no page auto-credits earnings or promises daily returns (savings-club model)', () => {
  for (const page of ['dashboard.html', 'invest.html', 'index.html', 'referral.html']) {
    const html = read(page);
    assert.doesNotMatch(html, /handleDailyCredit/, `${page} must not auto-credit earnings`);
    assert.doesNotMatch(html, /dailyEarning/, `${page} must not use daily earnings`);
    assert.doesNotMatch(html, /Daily ROI/, `${page} must not promise ROI`);
    assert.doesNotMatch(html, /Earn ₦\d+\/day/, `${page} must not promise daily earnings`);
    assert.doesNotMatch(html, /COMMISSION_MAP|getCommission/, `${page} must not create referral commissions`);
  }
});

test('former developer admin email and personal deposit account are removed', () => {
  for (const page of ['admin.html', 'admin-deposit.html', 'admin-users.html', 'admin-withdraw.html', 'login.html', 'terms.html', 'firestore.rules', 'deposit.html', 'contact.html']) {
    const html = read(page);
    assert.doesNotMatch(html, /anointedchidi7/i, `${page} still contains the former developer's admin email`);
    assert.doesNotMatch(html, /8125600222/, `${page} still contains the former developer's account/phone number`);
    assert.doesNotMatch(html, /Onyeka Annointed Chidi/, `${page} still shows the former developer as deposit account name`);
  }
});

test('deposit page forces the owner to add their own account before launch', () => {
  const html = read('deposit.html');
  assert.match(html, /0000000000/);
  assert.match(html, /Setup needed/);
});

test('savings goals and ajo circles replace the old investment plans', () => {
  const invest = read('invest.html');
  assert.match(invest, /Savings Goals/);
  assert.match(invest, /Ajo Teams/);
  assert.match(invest, /savingGoal/);
  assert.match(invest, /ajoCircle/);
  assert.doesNotMatch(invest, /totalExpected/);
});

test('dashboard returns old-plan principal only, with an honest wind-down notice', () => {
  const dash = read('dashboard.html');
  assert.match(dash, /old investment plan has ended/);
  assert.match(dash, /No earnings will be added/);
});

test('ajo teams support user-created 7/14/30-day contribution cycles', () => {
  const invest = read('invest.html');
  assert.match(invest, /data-days="7"/);
  assert.match(invest, /data-days="14"/);
  assert.match(invest, /data-days="30"/);
  assert.match(invest, /CYCLE_DAYS=\[7,14,30\]/);
  assert.match(invest, /Create an Ajo Team/);
  assert.match(invest, /collection\(db,'teams'\)/);
  assert.match(invest, /'members'/);
  assert.match(invest, /markPacked|Mark #/);
  assert.doesNotMatch(invest, /Ajo-5 Daily|Ajo-10 Daily/);

  const rules = read('firestore.rules');
  assert.match(rules, /match \/teams\/\{teamId\}/);
  assert.match(rules, /cycleDays in \[7, 14, 30\]/);
  assert.match(rules, /match \/members\/\{memberUid\}/);
});
