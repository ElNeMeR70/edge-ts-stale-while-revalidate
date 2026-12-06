import test from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import * as mod from '../index.mjs';
const { cacheControl } = mod;

test('edge-ts-stale-while-revalidate', () => {
  assert.equal(cacheControl({ maxAge: 30, swr: 120 }), 'public, max-age=30, stale-while-revalidate=120');
});
