import fs from 'fs';
import path from 'path';
import { expect, it } from 'vitest';

// ELI-4212: the repository has no licence file, so the app must not call itself open source. A model may be.
const files = fs.readdirSync('src', { recursive: true, encoding: 'utf8' }).map((file) => path.join('src', file));
const texts = [...files, 'index.html']
  .filter((file) => /\.(tsx?|html)$/.test(file))
  .map((file) => ({ file, text: fs.readFileSync(file, 'utf8').replace(/\s+/g, ' ') }));

const openSourceApp = /open[- ]source(?! (ai |language )?(models?|llms?|weights))/i;

it('the check separates the app from the models that it compares', () => {
  expect(openSourceApp.test('Try our open-source app')).toBe(true);
  expect(openSourceApp.test('Model Faceoff is free and open source.')).toBe(true);
  expect(openSourceApp.test('Compare free and open-source models')).toBe(false);
});

it('no screen says that the app is open source', () => {
  expect(texts.filter(({ text }) => openSourceApp.test(text)).map(({ file }) => file)).toEqual([]);
});

it('the email screen says that the app is free', () => {
  expect(fs.readFileSync('src/renderer/components/EmailGate/EmailGate.tsx', 'utf8')).toContain('Model Faceoff is free.');
});
