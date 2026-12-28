import Ionicons from '@expo/vector-icons/Ionicons'
import { useMemo, useState, type ReactElement } from 'react'
import { Pressable, SectionList, StyleSheet, Text, TextInput, View } from 'react-native'
import { COMING_SOON, LOCATIONS, STATES, type Location } from '../data/locations'
import { searchLocations } from '../lib/search'
import { colors, fonts, radius, space, TOUCH } from '../theme'
import { LocationRow } from './LocationRow'

interface Props {
  onPressLocation: (l: Location) => void
  selectedId?: string | null
  mode?: 'open' | 'pick'
  /** Rendered above the search box (scrolls with the list). */
  header?: ReactElement
  showComingSoon?: boolean
}

export function LocationList({ onPressLocation, selectedId, mode = 'open', header, showComingSoon = true }: Props) {
  const [query, setQuery] = useState('')
  const results = useMemo(() => searchLocations(LOCATIONS, query), [query])

  const sections = useMemo(
    () =>
      STATES.map((s) => ({ key: s.id, title: s.label, data: results.filter((l) => l.state === s.id) })).filter(
        (s) => s.data.length,
      ),
    [results],
  )

  const shopCount = `${results.length} ${results.length === 1 ? 'location' : 'locations'}`

  return (
    <SectionList
      sections={sections}
      keyExtractor={(l) => l.id}
      keyboardShouldPersistTaps="handled"
      keyboardDismissMode="on-drag"
      stickySectionHeadersEnabled={false}
      contentContainerStyle={styles.content}
      contentInsetAdjustmentBehavior="automatic"
      ListHeaderComponent={
        <View style={styles.top}>
          {header}
          <View style={styles.search}>
            <Ionicons name="search" size={20} color={colors.inkMute} />
            <TextInput
              value={query}
              onChangeText={setQuery}
              placeholder="City, state or ZIP"
              placeholderTextColor={colors.inkMute}
              style={styles.input}
              maxFontSizeMultiplier={1.4}
              autoCorrect={false}
              autoCapitalize="none"
              returnKeyType="search"
              clearButtonMode="never"
              accessibilityLabel="Search locations by city, state or ZIP"
            />
            {query ? (
              <Pressable
                onPress={() => setQuery('')}
                hitSlop={12}
                accessibilityRole="button"
                accessibilityLabel="Clear search"
                style={styles.clear}
              >
                <Ionicons name="close-circle" size={22} color={colors.inkMute} />
              </Pressable>
            ) : null}
          </View>
          <Text style={styles.count} accessibilityLiveRegion="polite">
            {shopCount}
          </Text>
        </View>
      }
      renderSectionHeader={({ section }) => (
        <Text style={styles.sectionTitle} accessibilityRole="header" maxFontSizeMultiplier={1.3}>
          {section.title}
        </Text>
      )}
      renderItem={({ item }) => (
        <LocationRow location={item} mode={mode} selected={item.id === selectedId} onPress={() => onPressLocation(item)} />
      )}
      ItemSeparatorComponent={() => <View style={{ height: space.md }} />}
      ListEmptyComponent={
        <View style={styles.empty}>
          <Text style={styles.emptyTitle}>No locations found</Text>
          <Text style={styles.emptyBody}>Try another city, state or ZIP code.</Text>
        </View>
      }
      ListFooterComponent={
        showComingSoon && !query && COMING_SOON.length ? (
          <View style={styles.soon}>
            <Text style={styles.sectionTitle}>Coming soon</Text>
            <View style={styles.soonList}>
              {COMING_SOON.map((c) => (
                <View key={c.city + c.state} style={styles.soonChip}>
                  <Text style={styles.soonText} maxFontSizeMultiplier={1.4}>
                    {c.city}, {c.state}
                  </Text>
                </View>
              ))}
            </View>
          </View>
        ) : undefined
      }
    />
  )
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: space.lg, paddingBottom: space.xxxl },
  top: { gap: space.md, paddingTop: space.sm },
  search: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.sm,
    minHeight: TOUCH + 4,
    backgroundColor: colors.paper,
    borderRadius: radius.pill,
    paddingLeft: space.lg,
    paddingRight: space.sm,
    borderWidth: 1.5,
    borderColor: colors.line,
  },
  input: { flex: 1, minWidth: 0, fontFamily: fonts.bodySemi, fontSize: 17, color: colors.ink, paddingVertical: 12 },
  clear: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
  count: { fontFamily: fonts.bodySemi, fontSize: 13, color: colors.inkMute, paddingHorizontal: space.sm },
  sectionTitle: {
    fontFamily: fonts.display,
    fontSize: 22,
    lineHeight: 28,
    letterSpacing: 0.4,
    textTransform: 'uppercase',
    color: colors.ink,
    marginTop: space.xl,
    marginBottom: space.md,
  },
  empty: { paddingVertical: space.xxxl, alignItems: 'center', gap: space.sm },
  emptyTitle: { fontFamily: fonts.bodyHeavy, fontSize: 17, color: colors.ink, textAlign: 'center' },
  emptyBody: { fontFamily: fonts.body, fontSize: 15, color: colors.inkMute, textAlign: 'center', lineHeight: 21 },
  soon: { marginTop: space.md },
  soonList: { flexDirection: 'row', flexWrap: 'wrap', gap: space.sm },
  soonChip: {
    borderRadius: radius.pill,
    borderWidth: 1.5,
    borderColor: colors.creamDeep,
    paddingHorizontal: space.md,
    paddingVertical: 6,
  },
  soonText: { fontFamily: fonts.bodySemi, fontSize: 14, color: colors.inkSoft },
})
