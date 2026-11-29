import React, { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { CareEventComposer } from '@/components/plant-detail/care-event-composer';
import { SwipeableLogItem } from '@/components/plant-detail/swipeable-log-item';
import { AnimatedEntrance } from '@/components/ui/animated-wrappers';
import { JournalSproutIllustration } from '@/components/ui/botanical-illustrations';
import { Chip } from '@/components/ui/chip';
import { SurfaceCard } from '@/components/ui/surface-card';
import {
  BorderWidth,
  Fonts,
  Radius,
  Spacing,
  Typography,
} from '@/constants/theme';
import { usePalette } from '@/hooks/use-theme';
import { triggerLightHaptic } from '@/services/haptics';
import type { CareEventType, NotebookEntry, UserPlant } from '@/types/plant';

type JournalFilter = 'all' | CareEventType;

const FILTER_ORDER: CareEventType[] = [
  'water',
  'fertilize',
  'ai_scan',
  'propagation',
  'repot',
  'prune',
  'note',
];

interface CareLogSectionProps {
  plant: UserPlant;
  plantEntries: NotebookEntry[];
  onShowToast: (message: string) => void;
  onEditEntry: (entry: NotebookEntry) => void;
  onDeleteEntry: (entry: NotebookEntry) => void;
}

/**
 * Pairs the quick care composer with an unboxed, canvas-mounted chronological
 * notebook timeline and event-type filter chips.
 */
export function CareLogSection({
  plant,
  plantEntries,
  onShowToast,
  onEditEntry,
  onDeleteEntry,
}: CareLogSectionProps) {
  const { t } = useTranslation();
  const palette = usePalette();
  const [activeFilter, setActiveFilter] = useState<JournalFilter>('all');

  const countsByType = useMemo(() => {
    const map = new Map<CareEventType, number>();
    for (const entry of plantEntries) {
      map.set(entry.eventType, (map.get(entry.eventType) ?? 0) + 1);
    }
    return map;
  }, [plantEntries]);

  const availableTypes = useMemo(
    () => FILTER_ORDER.filter((type) => (countsByType.get(type) ?? 0) > 0),
    [countsByType]
  );

  const filteredEntries = useMemo(() => {
    if (activeFilter === 'all') return plantEntries;
    return plantEntries.filter((e) => e.eventType === activeFilter);
  }, [plantEntries, activeFilter]);

  return (
    <View style={styles.sectionRoot}>
      <SurfaceCard variant="nested" style={styles.composerPanel}>
        <CareEventComposer plant={plant} onShowToast={onShowToast} />
      </SurfaceCard>

      <View style={styles.timelineHeaderBlock}>
        <View style={styles.timelineHeaderRow}>
          <Text
            style={[
              styles.sectionHeaderTitle,
              { color: palette.textPrimary, fontFamily: Fonts?.serifSemiBold },
            ]}>
            {t('plantDetail.journal.timelineTitle')}
          </Text>
          <View
            style={[
              styles.countPill,
              {
                backgroundColor: palette.primarySoft,
                borderColor: palette.primaryBorder,
              },
            ]}>
            <Text style={[styles.countPillText, { color: palette.primary }]}>
              {filteredEntries.length}
            </Text>
          </View>
        </View>

        {availableTypes.length > 1 && (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.filterChipsRow}>
            <Chip
              label={`${t('journalFilters.all')} (${plantEntries.length})`}
              size="sm"
              variant="subtle"
              selected={activeFilter === 'all'}
              selectedStyle="solid"
              onPress={() => {
                triggerLightHaptic();
                setActiveFilter('all');
              }}
            />
            {availableTypes.map((type) => {
              const count = countsByType.get(type) ?? 0;
              return (
                <Chip
                  key={type}
                  label={`${t(`editLog.types.${type}`)} (${count})`}
                  size="sm"
                  variant="subtle"
                  selected={activeFilter === type}
                  selectedStyle="solid"
                  onPress={() => {
                    triggerLightHaptic();
                    setActiveFilter(type);
                  }}
                />
              );
            })}
          </ScrollView>
        )}
      </View>

      {plantEntries.length === 0 ? (
        <View
          style={[
            styles.emptyTimelineBox,
            {
              backgroundColor: palette.bgSurface,
              borderColor: palette.borderSubtle,
            },
          ]}>
          <JournalSproutIllustration size={86} />
          <Text
            style={[
              styles.emptyTimelineTitle,
              { color: palette.textPrimary, fontFamily: Fonts?.serif },
            ]}>
            {t('plantDetail.journal.emptyTitle')}
          </Text>
          <Text
            style={[
              styles.emptyTimelineSubtitle,
              { color: palette.textSecondary },
            ]}>
            {t('plantDetail.journal.emptySubtitle')}
          </Text>
        </View>
      ) : filteredEntries.length === 0 ? (
        <View
          style={[
            styles.emptyTimelineBox,
            {
              backgroundColor: palette.bgSurface,
              borderColor: palette.borderSubtle,
            },
          ]}>
          <Text
            style={[
              styles.emptyTimelineSubtitle,
              { color: palette.textSecondary },
            ]}>
            {t('journalFilters.emptyFiltered', {
              type: t(`editLog.types.${activeFilter}`),
            })}
          </Text>
          <Chip
            label={t('journalFilters.showAll')}
            variant="primarySoft"
            onPress={() => setActiveFilter('all')}
          />
        </View>
      ) : (
        <View style={styles.timelineList}>
          {filteredEntries.map((entry, idx) => (
            <AnimatedEntrance key={entry.id} index={idx} animateLayout>
              <SwipeableLogItem
                entry={entry}
                isLast={idx === filteredEntries.length - 1}
                onEdit={onEditEntry}
                onDelete={onDeleteEntry}
              />
            </AnimatedEntrance>
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  sectionRoot: {
    gap: Spacing.lg,
  },
  composerPanel: {
    padding: Spacing.md,
  },
  timelineHeaderBlock: {
    gap: Spacing.sm,
  },
  timelineHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.sm,
  },
  filterChipsRow: {
    gap: 6,
    paddingRight: Spacing.xs,
  },
  sectionHeaderTitle: {
    fontSize: 18,
    fontWeight: '700',
  },
  countPill: {
    borderWidth: BorderWidth.hairline,
    borderRadius: Radius.full,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.half,
  },
  countPillText: {
    ...Typography.caption,
    fontWeight: '700',
  },
  timelineList: {
    marginTop: -Spacing.xs,
  },
  emptyTimelineBox: {
    marginTop: Spacing.xs,
    borderWidth: BorderWidth.hairline,
    borderStyle: 'dashed',
    borderRadius: Radius.md,
    paddingVertical: Spacing.lg,
    paddingHorizontal: Spacing.md,
    alignItems: 'center',
    gap: Spacing.xs,
  },
  emptyTimelineTitle: {
    ...Typography.cardTitle,
    marginTop: Spacing.xs,
  },
  emptyTimelineSubtitle: {
    ...Typography.caption,
    textAlign: 'center',
    maxWidth: 280,
    lineHeight: 18,
  },
});
