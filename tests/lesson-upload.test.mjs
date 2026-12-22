import assert from 'node:assert/strict';
import { test } from 'node:test';
import { canStartLearning, learningQuestion, setupLearning } from '../src/learning.js';

const file = { addEventListener(name, fn) { this[name] = fn; } };
const card = {
  dataset: { mode: 'custom' },
  setAttribute() {},
  addEventListener(name, fn) { this[name] = fn; },
};
const status = { textContent: 'Select a file.' };
const nodes = { 'lesson-file': file, 'lesson-status': status, 'lesson-panel': {}, 'online-panel': {} };
globalThis.document = {
  querySelectorAll: () => [card],
  getElementById: id => nodes[id],
};
setupLearning();
card.click();

function choose(name, text) {
  file.files = name ? [{ name, text, size: 100 }] : [];
  return file.change();
}

function lesson(prompt) {
  return JSON.stringify([{ prompt, answer: 1, choices: ['no', 'yes'] }]);
}

test('a late read cannot overwrite a newer lesson or its filename', async () => {
  const slow = Promise.withResolvers();
  const first = choose('slow.json', () => slow.promise);
  await choose('latest.json', async () => lesson('Latest'));
  slow.resolve(lesson('Old'));
  await first;
  const question = learningQuestion();
  assert.equal(question.prompt, 'Latest');
  assert.equal(question.choices[question.answer], 'yes');
  assert.match(status.textContent, /latest\.json/);
});

test('a late error cannot hide a successful upload', async () => {
  const slow = Promise.withResolvers();
  const first = choose('slow.json', () => slow.promise);
  await choose('new.json', async () => lesson('New'));
  slow.reject(new Error('Old read failed'));
  await first;
  assert.match(status.textContent, /new\.json/);
  assert.equal(learningQuestion().prompt, 'New');
});

test('clearing a selection invalidates pending files', async () => {
  const slow = Promise.withResolvers();
  const first = choose('slow.json', () => slow.promise);
  await choose(null);
  slow.resolve(lesson('Cleared'));
  await first;
  assert.equal(learningQuestion(), null);
  assert.equal(status.textContent, 'Select a file.');
  assert.equal(canStartLearning(), false);
});

test('a failed replacement discards the old questions', async () => {
  await choose('mixed.json', async () => JSON.stringify([null, ...JSON.parse(lesson('Good'))]));
  assert.equal(canStartLearning(), true);
  await choose('invalid.json', async () => '{}');
  assert.match(status.textContent, /array/);
  assert.equal(learningQuestion(), null);
});
