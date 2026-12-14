import assert from 'node:assert/strict';
import { test } from 'node:test';
import { byDay, dayKey, focusByBreaks, painByScore, streak, stressByBreaks } from './insights.ts';
import { sampleData, withSample } from './sample.ts';
import { SAMPLE_ID } from './store.ts';

test('the sample fills Riwayat with comparisons that are ready, all on days before today', () => {
  const now = new Date(2026, 11, 3, 15, 0);
  const { sessions, checkins, days: covered } = sampleData(now);
  const days = byDay(sessions, 14, now);

  const stress = stressByBreaks(days, checkins);
  assert.ok(stress.ready);
  assert.ok(stress.good.mean! < stress.low.mean!);
  assert.ok(painByScore(days, checkins).ready);
  const focus = focusByBreaks(days);
  assert.ok(focus.ready);
  assert.ok(focus.good.mean! >= focus.low.mean!);
  assert.equal(streak(days), 4);

  assert.ok(sessions.every((s) => s.id.startsWith(SAMPLE_ID)));
  assert.ok(!covered.includes(dayKey(now)));
  assert.ok(checkins.every((c) => covered.includes(c.day)));
  // Every sample day shows in Riwayat's default 14-day range.
  assert.ok(covered.every((k) => days.some((d) => d.key === k)));
});

test('loading the sample next to real data keeps every real session and check-in', () => {
  const now = new Date(2026, 11, 3, 15, 0);
  const sample = sampleData(now);
  const realDay = sample.days[5];
  const real = { ...sample.sessions[0], id: 'asli', started_at: new Date(2026, 11, 3, 9).toISOString() };
  const realCheckin = { day: realDay, neck: 9, back: 9, eyes: 9, stress: 9 };
  const merged = withSample(sample, [real], [realCheckin]);

  assert.equal(merged.sessions[0].id, 'asli');
  assert.equal(merged.sessions.length, sample.sessions.length + 1);
  assert.deepEqual(merged.checkins.find((c) => c.day === realDay), realCheckin);
  assert.ok(!merged.days.includes(realDay));
  // Clearing removes the sample's sessions and the check-ins it added, and nothing else.
  assert.deepEqual(merged.sessions.filter((s) => !s.id.startsWith(SAMPLE_ID)), [real]);
  assert.deepEqual(merged.checkins.filter((c) => !merged.days.includes(c.day)), [realCheckin]);
});
