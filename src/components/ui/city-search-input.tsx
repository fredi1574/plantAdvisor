import { Search } from 'lucide-react-native';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { BotanicalInput } from '@/components/ui/botanical-input';
import { Chip } from '@/components/ui/chip';
import { BorderWidth, Radius, Spacing } from '@/constants/theme';
import { usePalette } from '@/hooks/use-theme';
import {
  searchWeatherLocations,
  type WeatherLocationResult,
} from '@/services/careIntelligenceService';

interface CitySearchInputProps {
  placeholder: string;
  searchingLabel: string;
  emptyLabel: string;
  buttonSize?: number;
  onSelectCity: (location: WeatherLocationResult) => void;
}

/**
 * Reusable Open-Meteo geocoding city search input + result chips,
 * shared between Profile's LocationClimateCard and PlantAdaptiveCareCard.
 */
export function CitySearchInput({
  placeholder,
  searchingLabel,
  emptyLabel,
  buttonSize = 40,
  onSelectCity,
}: CitySearchInputProps) {
  const { t, i18n } = useTranslation();
  const palette = usePalette();

  const [query, setQuery] = useState('');
  const [results, setResults] = useState<WeatherLocationResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [touched, setTouched] = useState(false);

  const handleSearch = async () => {
    const trimmed = query.trim();
    if (trimmed.length < 2) {
      setResults([]);
      return;
    }
    setIsSearching(true);
    setTouched(true);
    try {
      const found = await searchWeatherLocations(trimmed, i18n.language);
      setResults(found);
    } catch {
      setResults([]);
    } finally {
      setIsSearching(false);
    }
  };

  const handleSelect = (loc: WeatherLocationResult) => {
    setQuery('');
    setResults([]);
    setTouched(false);
    onSelectCity(loc);
  };

  return (
    <View style={styles.root}>
      <View style={styles.searchRow}>
        <BotanicalInput
          surface="subtle"
          value={query}
          onChangeText={(val) => {
            setQuery(val);
            if (!val.trim()) {
              setResults([]);
              setTouched(false);
            }
          }}
          onSubmitEditing={() => void handleSearch()}
          returnKeyType="search"
          placeholder={placeholder}
          style={styles.searchInput}
        />
        <Pressable
          onPress={() => void handleSearch()}
          accessibilityRole="button"
          accessibilityLabel={t('a11y.searchCity')}
          style={({ pressed }) => [
            styles.searchBtn,
            {
              width: buttonSize,
              height: buttonSize,
              backgroundColor: palette.primarySoft,
              borderColor: palette.primaryBorder,
            },
            pressed && { opacity: 0.78 },
          ]}>
          <Search size={15} color={palette.primary} />
        </Pressable>
      </View>

      {isSearching ? (
        <Text style={[styles.helperText, { color: palette.textMuted }]}>
          {searchingLabel}
        </Text>
      ) : results.length > 0 ? (
        <View style={styles.chipsRow}>
          {results.map((loc) => (
            <Chip
              key={loc.id}
              label={loc.displayLabel}
              variant="subtle"
              size="sm"
              onPress={() => handleSelect(loc)}
            />
          ))}
        </View>
      ) : touched ? (
        <Text style={[styles.helperText, { color: palette.textMuted }]}>
          {emptyLabel}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    gap: Spacing.xs,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  searchInput: {
    flex: 1,
  },
  searchBtn: {
    borderRadius: Radius.md,
    borderWidth: BorderWidth.hairline,
    alignItems: 'center',
    justifyContent: 'center',
  },
  helperText: {
    fontSize: 12,
    lineHeight: 17,
  },
  chipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
});
