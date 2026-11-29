import { Activity, CheckCircle2, MapPin } from 'lucide-react-native';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { StyleSheet, Text, View } from 'react-native';

import { SurfaceCard } from '@/components/ui/surface-card';
import { Radius, Spacing, Typography } from '@/constants/theme';
import { usePalette } from '@/hooks/use-theme';
import { localizeLocation } from '@/i18n/plantDisplay';
import { usePlantStore } from '@/store/usePlantStore';
import type { NotebookEntry, UserPlant } from '@/types/plant';
import { DAY_MS, doesPlantNeedWatering } from '@/utils/watering';

export interface GardenInsightsSummary {
  logsLast30Days: number;
  onSchedulePercent: number;
  topRoom: string | null;
}

export function computeGardenInsights(
  plants: UserPlant[],
  entries: NotebookEntry[],
  nowMs: number = Date.now()
): GardenInsightsSummary {
  const cutoffMs = nowMs - 30 * DAY_MS;
  let logsLast30Days = 0;
  for (const entry of entries) {
    const ts = new Date(entry.timestamp).getTime();
    if (!Number.isNaN(ts) && ts >= cutoffMs) {
      logsLast30Days += 1;
    }
  }

  let onScheduleCount = 0;
  const roomCounts = new Map<string, number>();

  for (const plant of plants) {
    if (!doesPlantNeedWatering(plant, nowMs)) {
      onScheduleCount += 1;
    }
    const loc = plant.location.trim();
    if (loc) {
      roomCounts.set(loc, (roomCounts.get(loc) ?? 0) + 1);
    }
  }

  const onSchedulePercent =
    plants.length > 0
      ? Math.round((onScheduleCount / plants.length) * 100)
      : 100;

  let topRoom: string | null = null;
  let bestCount = 0;
  for (const [room, count] of roomCounts.entries()) {
    if (count > bestCount) {
      bestCount = count;
      topRoom = room;
    }
  }

  return {
    logsLast30Days,
    onSchedulePercent,
    topRoom,
  };
}

export function GardenInsightsCard() {
  const { t, i18n } = useTranslation();
  const palette = usePalette();
  const plants = usePlantStore((s) => s.plants);
  const entries = usePlantStore((s) => s.entries);

  const insights = useMemo(
    () => computeGardenInsights(plants, entries),
    [plants, entries]
  );

  if (plants.length === 0) return null;

  const localizedTopRoom = insights.topRoom
    ? localizeLocation(insights.topRoom, i18n.language)
    : t('gardenInsights.noRoomYet');

  return (
    <View style={styles.sectionGroup}>
      <Text style={[styles.sectionEyebrow, { color: palette.textMuted }]}>
        {t('gardenInsights.eyebrow')}
      </Text>

      <SurfaceCard variant="elevated" style={styles.card}>
        <View style={styles.statsRow}>
          <View
            style={[styles.statTile, { backgroundColor: palette.bgSubtle }]}>
            <View
              style={[
                styles.iconBadge,
                { backgroundColor: palette.primarySoft },
              ]}>
              <Activity size={14} color={palette.primary} />
            </View>
            <Text style={[styles.statValue, { color: palette.textPrimary }]}>
              {insights.logsLast30Days}
            </Text>
            <Text
              style={[styles.statLabel, { color: palette.textSecondary }]}
              numberOfLines={1}>
              {t('gardenInsights.logsThisMonth')}
            </Text>
          </View>

          <View
            style={[styles.statTile, { backgroundColor: palette.bgSubtle }]}>
            <View
              style={[
                styles.iconBadge,
                { backgroundColor: palette.thrivingBg },
              ]}>
              <CheckCircle2 size={14} color={palette.thrivingText} />
            </View>
            <Text style={[styles.statValue, { color: palette.textPrimary }]}>
              {insights.onSchedulePercent}%
            </Text>
            <Text
              style={[styles.statLabel, { color: palette.textSecondary }]}
              numberOfLines={1}>
              {t('gardenInsights.onSchedule')}
            </Text>
          </View>

          <View
            style={[styles.statTile, { backgroundColor: palette.bgSubtle }]}>
            <View
              style={[
                styles.iconBadge,
                { backgroundColor: palette.accentTerracottaSoft },
              ]}>
              <MapPin size={14} color={palette.accentTerracotta} />
            </View>
            <Text
              style={[styles.statValueRoom, { color: palette.textPrimary }]}
              numberOfLines={1}>
              {localizedTopRoom}
            </Text>
            <Text
              style={[styles.statLabel, { color: palette.textSecondary }]}
              numberOfLines={1}>
              {t('gardenInsights.topRoom')}
            </Text>
          </View>
        </View>

        <Text style={[styles.footnote, { color: palette.textMuted }]}>
          {t('gardenInsights.footnote')}
        </Text>
      </SurfaceCard>
    </View>
  );
}

const styles = StyleSheet.create({
  sectionGroup: {
    gap: Spacing.sm,
  },
  sectionEyebrow: {
    ...Typography.eyebrow,
    letterSpacing: 1.2,
    paddingHorizontal: Spacing.xs,
  },
  card: {
    padding: Spacing.md,
    gap: Spacing.sm,
  },
  statsRow: {
    flexDirection: 'row',
    gap: Spacing.xs,
  },
  statTile: {
    flex: 1,
    borderRadius: Radius.md,
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.xs + 2,
    alignItems: 'center',
    gap: 4,
  },
  iconBadge: {
    width: 28,
    height: 28,
    borderRadius: Radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statValue: {
    fontSize: 17,
    fontWeight: '800',
  },
  statValueRoom: {
    fontSize: 13,
    fontWeight: '800',
    textAlign: 'center',
  },
  statLabel: {
    fontSize: 11,
    fontWeight: '600',
    textAlign: 'center',
  },
  footnote: {
    fontSize: 12,
    lineHeight: 17,
  },
});
