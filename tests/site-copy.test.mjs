import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const html = await readFile(new URL('../out/index.html', import.meta.url), 'utf8');

test('uses the simplified Coding Agent Alerts identity', () => {
  assert.match(html, /Coding Agent Alerts/);
  assert.doesNotMatch(html, /emergenc/i);
});

test('keeps the owner-only production revert use case explicit', () => {
  assert.match(html, /single-recipient operational notification service/i);
  assert.match(html, /revert pull request is mergeable/i);
  assert.match(html, /Reply STOP to unsubscribe/i);
});

test('publishes metadata against the custom domain', () => {
  assert.match(html, /https:\/\/alerts\.socratium\.xyz/);
});
