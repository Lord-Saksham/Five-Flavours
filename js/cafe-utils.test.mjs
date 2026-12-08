import test from 'node:test';
import assert from 'node:assert/strict';
import {
  matchesCategory,
  normalizeAddressText,
  getCafeOpenStatus,
} from './cafe-utils.js';

test('matchesCategory handles all and specific categories', () => {
  assert.equal(matchesCategory('brews', 'all'), true);
  assert.equal(matchesCategory('brews', 'brews'), true);
  assert.equal(matchesCategory('bowls', 'brews'), false);
  assert.equal(matchesCategory('wraps', ''), true);
});

test('normalizeAddressText collapses whitespace cleanly', () => {
  assert.equal(
    normalizeAddressText('  153/1, Shipra Path,\n  Mansarovar, Jaipur  '),
    '153/1, Shipra Path, Mansarovar, Jaipur'
  );
  assert.equal(normalizeAddressText(''), '');
});

test('getCafeOpenStatus accurately reports 11 AM to 11 PM IST hours', () => {
  assert.deepEqual(getCafeOpenStatus(10 * 60 + 59), {
    isOpen: false,
    label: 'Closed Now · Opens 11:00 AM',
  });
  assert.deepEqual(getCafeOpenStatus(11 * 60), {
    isOpen: true,
    label: 'Open Now · Closes 11:00 PM',
  });
  assert.deepEqual(getCafeOpenStatus(16 * 60 + 30), {
    isOpen: true,
    label: 'Open Now · Closes 11:00 PM',
  });
  assert.deepEqual(getCafeOpenStatus(23 * 60), {
    isOpen: false,
    label: 'Closed Now · Opens 11:00 AM',
  });
});
