import { describe, expect, it } from 'vitest';
import {
  EMPTY_STATE,
  Pitch,
  computeStats,
  parseTrackerState,
} from '@/lib/linkTracker';
import { LINK_BUILDING_SOURCES } from '@/data/linkBuildingSources';

const makePitch = (overrides: Partial<Pitch>): Pitch => ({
  id: 'p1',
  createdAt: '2026-07-07T00:00:00.000Z',
  platform: 'Qwoted',
  outlet: '',
  topic: 'Mercados de Natal',
  deadline: '',
  status: 'para_enviar',
  linkUrl: '',
  notes: '',
  ...overrides,
});

describe('parseTrackerState', () => {
  it('returns empty state for null, invalid JSON and non-objects', () => {
    expect(parseTrackerState(null)).toEqual(EMPTY_STATE);
    expect(parseTrackerState('not json')).toEqual(EMPTY_STATE);
    expect(parseTrackerState('"string"')).toEqual(EMPTY_STATE);
  });

  it('recovers valid data and drops malformed fields', () => {
    const state = parseTrackerState(
      JSON.stringify({
        sourceStatus: { qwoted: { signedUp: true, notes: 'ok' } },
        pitches: 'oops',
      }),
    );
    expect(state.sourceStatus.qwoted.signedUp).toBe(true);
    expect(state.pitches).toEqual([]);
  });
});

describe('computeStats', () => {
  it('counts sent pitches and won links', () => {
    const stats = computeStats([
      makePitch({ id: 'a', status: 'para_enviar' }),
      makePitch({ id: 'b', status: 'enviado' }),
      makePitch({ id: 'c', status: 'link_conquistado' }),
      makePitch({ id: 'd', status: 'recusado' }),
    ]);
    expect(stats.totalPitches).toBe(4);
    expect(stats.sent).toBe(3);
    expect(stats.linksWon).toBe(1);
    expect(stats.conversionRate).toBeCloseTo(1 / 3);
  });

  it('has no conversion rate before any pitch is sent', () => {
    expect(computeStats([]).conversionRate).toBeNull();
    expect(
      computeStats([makePitch({ status: 'para_enviar' })]).conversionRate,
    ).toBeNull();
  });
});

describe('LINK_BUILDING_SOURCES', () => {
  it('has unique ids and valid urls', () => {
    const ids = LINK_BUILDING_SOURCES.map((s) => s.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const source of LINK_BUILDING_SOURCES) {
      expect(source.url).toMatch(/^https:\/\//);
      expect(source.name.length).toBeGreaterThan(0);
    }
  });
});
