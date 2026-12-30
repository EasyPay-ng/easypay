const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const read = (f) => readFileSync(path.join(root, f), 'utf8');

test('ask page sends anonymous messages without login', () => {
  const html = read('ask.html');
  assert.match(html, /Send Anonymously/);
  assert.match(html, /collection\(db,'messages'\)/);
  assert.match(html, /toUsername:username/);
  assert.match(html, /serverTimestamp\(\)/);
  assert.match(html, /publicProfiles/);
  assert.doesNotMatch(html, /onAuthStateChanged/);
});

test('dashboard shows the inbox with copy-link, open/close toggle and delete', () => {
  const html = read('dashboard.html');
  assert.match(html, /id="inboxSection"/);
  assert.match(html, /loadAnonymousInbox/);
  assert.match(html, /ask\.html/);
  assert.match(html, /Copy My Link/);
  assert.match(html, /Close Inbox|Open Inbox/);
  assert.match(html, /data-msgdel/);
  assert.match(html, /ensurePublicProfile/);
});

test('rules: public send, owner-only read/delete for anonymous messages', () => {
  const rules = read('firestore.rules');
  assert.match(rules, /match \/messages\/\{messageId\}/);
  assert.match(rules, /match \/publicProfiles\/\{username\}/);
  assert.match(rules, /allow read: if true;/);
  assert.match(rules, /createdAt == request\.time/);
  assert.match(rules, /text\.size\(\) <= 500/);
});
