import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const {
  PROMISES_DATA,
  createPromiseState,
  togglePromiseSealed,
  filterPromises,
  computePromiseStats,
} = require('../script.js');

test('contains exactly 22 sequentially numbered promises', () => {
  assert.equal(PROMISES_DATA.length, 22);
  PROMISES_DATA.forEach((promise: { id: number; number: string; title: string; text: string }, idx: number) => {
    const expectedId = idx + 1;
    assert.equal(promise.id, expectedId);
    assert.equal(promise.number, String(expectedId).padStart(2, '0'));
    assert.ok(promise.title.length > 0);
    assert.ok(promise.text.length > 0);
  });
});

test('preserves key promise titles and wording faithfully', () => {
  assert.equal(PROMISES_DATA[0].title, 'Promise to Always Stay Happy');
  assert.equal(PROMISES_DATA[13].title, 'Promise to Become Financially Independent');
  assert.equal(PROMISES_DATA[21].title, 'Promise to Always Choose Each Other in Every Situation');
});

test('togglePromiseSealed adds, removes, and ignores invalid IDs', () => {
  let sealed = createPromiseState(PROMISES_DATA, [1, 999]);
  assert.equal(sealed.size, 1);
  assert.equal(sealed.has(1), true);
  assert.equal(sealed.has(999), false);

  sealed = togglePromiseSealed(sealed, 22, PROMISES_DATA);
  assert.equal(sealed.size, 2);
  assert.equal(sealed.has(22), true);

  sealed = togglePromiseSealed(sealed, 1, PROMISES_DATA);
  assert.equal(sealed.size, 1);
  assert.equal(sealed.has(1), false);

  const unchanged = togglePromiseSealed(sealed, 99, PROMISES_DATA);
  assert.equal(unchanged.size, 1);
});

test('filterPromises and computePromiseStats accurately report counts and slices', () => {
  const sealed = createPromiseState(PROMISES_DATA, [2, 5, 10, 22]);
  assert.equal(filterPromises(PROMISES_DATA, sealed, 'all').length, 22);
  assert.equal(filterPromises(PROMISES_DATA, sealed, 'sealed').length, 4);
  assert.equal(filterPromises(PROMISES_DATA, sealed, 'unsealed').length, 18);

  const stats = computePromiseStats(PROMISES_DATA, sealed);
  assert.deepEqual(stats, {
    total: 22,
    sealed: 4,
    unsealed: 18,
    percent: 18,
  });
});

test('pickBirthdayEmblem cycles through romantic birthday emblems cleanly', () => {
  const { pickBirthdayEmblem } = require('../script.js');
  assert.equal(pickBirthdayEmblem(0), 'balloon');
  assert.equal(pickBirthdayEmblem(1), 'crown');
  assert.equal(pickBirthdayEmblem(2), 'badge22');
  assert.equal(pickBirthdayEmblem(3), 'balloon');
  assert.equal(pickBirthdayEmblem(-1), 'crown');
});

test('createTapBurstConfig scales safely for mobile, modes, and reduced motion', () => {
  const { createTapBurstConfig, TAP_BURST_PALETTES } = require('../script.js');

  const reduced = createTapBurstConfig('tap', false, true);
  assert.equal(reduced.enabled, false);
  assert.equal(reduced.hearts, 0);
  assert.equal(reduced.ribbons, 0);

  const desktopTap = createTapBurstConfig('tap', false, false);
  assert.equal(desktopTap.enabled, true);
  assert.ok(desktopTap.hearts > 0 && desktopTap.ribbons > 0);
  assert.ok(desktopTap.sparkles > 0 && desktopTap.petals > 0);
  assert.equal(desktopTap.rings, 2);
  assert.equal(desktopTap.emblems, 1);

  const mobileTap = createTapBurstConfig('tap', true, false);
  assert.ok(mobileTap.hearts <= desktopTap.hearts);
  assert.ok(mobileTap.maxRadius < desktopTap.maxRadius);

  const celebrate = createTapBurstConfig('celebrate', false, false);
  assert.ok(celebrate.hearts > desktopTap.hearts);
  assert.ok(celebrate.ribbons > desktopTap.ribbons);
  assert.equal(celebrate.rings, 3);
  assert.equal(celebrate.emblems, 2);

  assert.ok(TAP_BURST_PALETTES.hearts.length >= 3);
  assert.ok(TAP_BURST_PALETTES.ribbons.length >= 4);
  assert.ok(TAP_BURST_PALETTES.sparkles.length >= 3);
});

test('Chapters V–VIII contain exact requested items and toggle helpers work cleanly', () => {
  const {
    VOWS_DATA,
    FUTURE_DREAMS_DATA,
    OPEN_WHEN_LETTERS,
    toggleIdInSet,
    addIdToSet,
  } = require('../script.js');

  assert.equal(VOWS_DATA.length, 10);
  assert.equal(FUTURE_DREAMS_DATA.length, 6);
  assert.equal(OPEN_WHEN_LETTERS.length, 6);

  let kept = new Set<number>();
  kept = toggleIdInSet(kept, 1, VOWS_DATA);
  assert.equal(kept.has(1), true);
  kept = toggleIdInSet(kept, 1, VOWS_DATA);
  assert.equal(kept.has(1), false);
  kept = toggleIdInSet(kept, 999, VOWS_DATA);
  assert.equal(kept.size, 0);

  let opened = new Set<number>();
  opened = addIdToSet(opened, 3, OPEN_WHEN_LETTERS);
  opened = addIdToSet(opened, 3, OPEN_WHEN_LETTERS);
  opened = addIdToSet(opened, 99, OPEN_WHEN_LETTERS);
  assert.equal(opened.size, 1);
  assert.equal(opened.has(3), true);
});

