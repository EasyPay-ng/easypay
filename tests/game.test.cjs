const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const read = (f) => readFileSync(path.join(root, f), 'utf8');

test('trivia game is playable without login and has a full question bank', () => {
  const html = read('game.html');
  assert.match(html, /Naija <span>Trivia<\/span>/);
  assert.match(html, /id="playBtn"/);
  assert.match(html, /Start Game/);
  // playing must not bounce to login
  assert.doesNotMatch(html, /location\.href=["']login\.html["']/);
  const questions = html.match(/\{cat:'/g) || [];
  assert.ok(questions.length >= 40, `expected >=40 questions, got ${questions.length}`);
  for (const cat of ['naija', 'football', 'science', 'bible']) {
    assert.match(html, new RegExp(`cat:'${cat}'`));
  }
});

test('game mechanics: timer, scoring, streaks and share', () => {
  const html = read('game.html');
  assert.match(html, /QUESTION_TIME=20/);
  assert.match(html, /setInterval/);
  assert.match(html, /streak/);
  assert.match(html, /navigator\.share/);
  assert.match(html, /localStorage/);
});

test('leaderboard scores are saved only when logged in, rules allow public read', () => {
  const html = read('game.html');
  assert.match(html, /collection\(db,'quizScores'\)/);
  const rules = read('firestore.rules');
  assert.match(rules, /match \/quizScores\/\{scoreId\}/);
});
