import { computeGardenInsights } from '@/components/profile/garden-insights-card';
import type { NotebookEntry, UserPlant } from '@/types/plant';

const makePlant = (
  id: string,
  location: string,
  daysAgoWatered: number,
  intervalDays: number,
  nowMs: number
): UserPlant => ({
  id,
  nickname: `Plant ${id}`,
  photoUri: 'https://example.com/plant.jpg',
  acquiredAt: '2026-01-01T00:00:00.000Z',
  location,
  isIndoor: true,
  lightExposure: 'bright_indirect',
  hasDrainageHole: true,
  potMaterial: 'terracotta',
  lastWateredAt: new Date(
    nowMs - daysAgoWatered * 24 * 60 * 60 * 1000
  ).toISOString(),
  customWateringIntervalDays: intervalDays,
  species: {
    id: `sp-${id}`,
    commonName: 'Monstera',
    scientificName: 'Monstera deliciosa',
    family: 'Araceae',
    plantType: 'foliage',
    baselineCare: {
      idealLight: 'Bright indirect',
      baseWateringDays: intervalDays,
      soilRecommendation: 'Chunky aroid mix',
      succulentGuardrails: {
        isSucculentOrCactus: false,
        neverMistFoliage: false,
        soakAndDryRequired: false,
        minimumDryBackDays: 3,
        rotWarningNote: '',
      },
    },
  },
});

const makeEntry = (
  id: string,
  daysAgo: number,
  nowMs: number
): NotebookEntry => ({
  id,
  plantId: 'p1',
  eventType: 'water',
  timestamp: new Date(nowMs - daysAgo * 24 * 60 * 60 * 1000).toISOString(),
  title: 'Watered',
  notes: 'Thorough soak',
});

describe('computeGardenInsights', () => {
  it('computes 30-day log count, on-schedule ratio, and top room', () => {
    const nowMs = Date.UTC(2026, 10, 29);
    const plants = [
      makePlant('p1', 'South Sill', 2, 7, nowMs), // on schedule
      makePlant('p2', 'South Sill', 10, 7, nowMs), // overdue
      makePlant('p3', 'Bedroom', 1, 7, nowMs), // on schedule
      makePlant('p4', 'South Sill', 3, 7, nowMs), // on schedule
    ];
    const entries = [
      makeEntry('e1', 2, nowMs),
      makeEntry('e2', 15, nowMs),
      makeEntry('e3', 29, nowMs),
      makeEntry('e4', 45, nowMs), // outside 30-day window
    ];

    const summary = computeGardenInsights(plants, entries, nowMs);
    expect(summary.logsLast30Days).toBe(3);
    expect(summary.onSchedulePercent).toBe(75);
    expect(summary.topRoom).toBe('South Sill');
  });

  it('handles empty gardens gracefully', () => {
    const summary = computeGardenInsights([], []);
    expect(summary.logsLast30Days).toBe(0);
    expect(summary.onSchedulePercent).toBe(100);
    expect(summary.topRoom).toBeNull();
  });
});
