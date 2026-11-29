import { Globe, MapPin } from 'lucide-react-native';
import { useTranslation } from 'react-i18next';
import { StyleSheet, Text, View } from 'react-native';

import { Chip } from '@/components/ui/chip';
import { CitySearchInput } from '@/components/ui/city-search-input';
import { SurfaceCard } from '@/components/ui/surface-card';
import { BorderWidth, Radius, Spacing, Typography } from '@/constants/theme';
import { usePalette } from '@/hooks/use-theme';
import type {
  Hemisphere,
  WeatherLocationResult,
} from '@/services/careIntelligenceService';
import { triggerLightHaptic } from '@/services/haptics';
import { usePlantStore } from '@/store/usePlantStore';

interface LocationClimateCardProps {
  onShowToast: (message: string) => void;
}

export function LocationClimateCard({
  onShowToast,
}: LocationClimateCardProps) {
  const { t } = useTranslation();
  const palette = usePalette();
  const adaptiveCarePrefs = usePlantStore((s) => s.adaptiveCarePrefs);
  const setAdaptiveCarePrefs = usePlantStore((s) => s.setAdaptiveCarePrefs);

  const handleSelectCity = (loc: WeatherLocationResult) => {
    triggerLightHaptic();
    const hemisphere: Hemisphere = loc.latitude < 0 ? 'southern' : 'northern';
    setAdaptiveCarePrefs({
      cityName: loc.displayLabel,
      latitude: loc.latitude.toFixed(2),
      longitude: loc.longitude.toFixed(2),
      hemisphere,
    });
    onShowToast(
      t('profile.locationClimate.updatedToast', { city: loc.displayLabel })
    );
  };

  const handleHemisphereChange = (hemisphere: Hemisphere) => {
    if (adaptiveCarePrefs.hemisphere === hemisphere) return;
    triggerLightHaptic();
    setAdaptiveCarePrefs({ hemisphere });
    onShowToast(
      t('profile.locationClimate.hemisphereToast', {
        hemisphere:
          hemisphere === 'northern'
            ? t('profile.locationClimate.northOption')
            : t('profile.locationClimate.southOption'),
      })
    );
  };

  return (
    <View style={styles.sectionGroup}>
      <Text style={[styles.sectionEyebrow, { color: palette.textMuted }]}>
        {t('profile.locationClimate.eyebrow')}
      </Text>

      <SurfaceCard variant="elevated" style={styles.card}>
        <View style={styles.currentRow}>
          <View
            style={[
              styles.iconBadge,
              { backgroundColor: palette.primarySoft },
            ]}>
            <MapPin size={15} color={palette.primary} />
          </View>
          <View style={styles.currentCopy}>
            <Text style={[styles.currentLabel, { color: palette.textMuted }]}>
              {t('profile.locationClimate.currentCity')}
            </Text>
            <Text
              style={[styles.currentValue, { color: palette.textPrimary }]}
              numberOfLines={1}>
              {adaptiveCarePrefs.cityName ||
                `${adaptiveCarePrefs.latitude}, ${adaptiveCarePrefs.longitude}`}
            </Text>
          </View>
        </View>

        <CitySearchInput
          placeholder={t('profile.locationClimate.searchPlaceholder')}
          searchingLabel={t('profile.locationClimate.searching')}
          emptyLabel={t('profile.locationClimate.noCitiesFound')}
          onSelectCity={handleSelectCity}
        />

        <View
          style={[
            styles.hemisphereRow,
            { borderTopColor: palette.borderSubtle },
          ]}>
          <View style={styles.hemisphereTitleRow}>
            <Globe size={14} color={palette.textSecondary} />
            <Text
              style={[styles.hemisphereLabel, { color: palette.textPrimary }]}>
              {t('profile.locationClimate.hemisphereLabel')}
            </Text>
          </View>
          <View style={styles.hemisphereChips}>
            <Chip
              label={t('profile.locationClimate.northOption')}
              size="sm"
              variant="subtle"
              selected={adaptiveCarePrefs.hemisphere === 'northern'}
              selectedStyle="solid"
              onPress={() => handleHemisphereChange('northern')}
            />
            <Chip
              label={t('profile.locationClimate.southOption')}
              size="sm"
              variant="subtle"
              selected={adaptiveCarePrefs.hemisphere === 'southern'}
              selectedStyle="solid"
              onPress={() => handleHemisphereChange('southern')}
            />
          </View>
        </View>

        <Text style={[styles.footnote, { color: palette.textMuted }]}>
          {t('profile.locationClimate.footnote')}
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
  currentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  iconBadge: {
    width: 32,
    height: 32,
    borderRadius: Radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  currentCopy: {
    flex: 1,
    gap: 1,
  },
  currentLabel: {
    ...Typography.caption,
  },
  currentValue: {
    fontSize: 14,
    fontWeight: '700',
  },
  hemisphereRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.sm,
    paddingTop: Spacing.sm,
    borderTopWidth: BorderWidth.hairline,
  },
  hemisphereTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  hemisphereLabel: {
    fontSize: 13,
    fontWeight: '600',
  },
  hemisphereChips: {
    flexDirection: 'row',
    gap: 6,
  },
  footnote: {
    fontSize: 12,
    lineHeight: 17,
  },
});
