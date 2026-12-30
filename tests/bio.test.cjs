const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const read = (f) => readFileSync(path.join(root, f), 'utf8');

test('public bio page renders links from the public profile without login', () => {
  const html = read('bio.html');
  assert.match(html, /publicProfiles/);
  assert.match(html, /profile\.links/);
  assert.match(html, /target="_blank"/);
  assert.doesNotMatch(html, /onAuthStateChanged/);
  // only http(s) links are rendered
  assert.match(html, /https\?:/);
});

test('dashboard has the EasyBio editor (add/save links, bio line, copy link)', () => {
  const html = read('dashboard.html');
  assert.match(html, /id="bioSection"/);
  assert.match(html, /loadBioEditor/);
  assert.match(html, /bioLinks/);
  assert.match(html, /Add Link/);
  assert.match(html, /Save My Page/);
  assert.match(html, /Copy My Link/);
  assert.match(html, /bio\.html/);
});

test('rules cap public profile links at 8', () => {
  const rules = read('firestore.rules');
  assert.match(rules, /links\.size\(\) <= 8/);
});
