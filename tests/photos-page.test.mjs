import { test } from 'node:test';
import assert from 'node:assert/strict';
import { folderLink, videoSrc, wideSrc, VIDEO, STEPS } from '../src/lib/photos-page.js';

test('folderLink only accepts a Drive folder id', () => {
  assert.equal(folderLink('1AbC_def-GHIjkl'), 'https://drive.google.com/drive/folders/1AbC_def-GHIjkl');
  assert.equal(folderLink(''), '');
  assert.equal(folderLink('https://evil.example/x'), '');
  assert.equal(folderLink('abc'), '');
});

test('videoSrc takes only a full https address from the env', () => {
  assert.equal(videoSrc('https://cdn.example.com/v.mp4'), 'https://cdn.example.com/v.mp4');
  assert.equal(videoSrc('http://cdn.example.com/v.mp4'), VIDEO.src);
  assert.equal(videoSrc(''), VIDEO.src);
});

test('steps say street only, never town', () => {
  const all = STEPS.map((s) => `${s.title} ${s.text}`).join(' ');
  assert.match(all, /street only/i);
  assert.doesNotMatch(all, /—/);
});

test('wide video only when the default video is in use', () => {
  assert.equal(wideSrc(''), VIDEO.wideSrc);
  assert.equal(wideSrc('https://cdn.example.com/v.mp4'), '');
});
