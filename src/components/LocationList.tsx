import Ionicons from '@expo/vector-icons/Ionicons'
import { useMemo, useState, type ReactElement } from 'react'
import { Pressable, SectionList, StyleSheet, Text, TextInput, View } from 'react-native'
import { COMING_SOON, LOCATIONS, STATES, type Location } from '../data/locations'
import { searchLocations } from '../lib/search'
import { colors, fonts, radius, space, TOUCH } from '../theme'
import { Button } from './Button'
import { LocationRow } from './LocationRow'

interface Props {
  onPressLocation: (l: Location) => void
  selectedId?: string | null
  mode?: 'open' | 'pick'
  /** Rendered above the search box (scrolls with the list). */
  header?: ReactElement
  showComingSoon?: boolean
}

interface Row {
  location: Location
  miles?: number
}

const byState = (shops: Location[]) =>
  STATES.map((s) => ({
    key: s.id,
    title: s.label,
    data: shops.filter((l) => l.state === s.id).map((location): Row => ({ location })),
  })).filter((s) => s.data.length)

const plural = (n: number) => `${n} ${n === 1 ? 'location' : 'locations'}`

export function LocationList({ onPressLocation, selectedId, mode = 'open', header, showComingSoon = true }: Props) {
  const [query, setQuery] = useState('')
  const search = useMemo(() => searchLocations(LOCATIONS, query), [query])

  const sections = useMemo(() => {
    switch (search.kind) {
      case 'all':
      case 'partial-zip':
        return byState(LOCATIONS)
      case 'match':
        return byState(search.shops)
      case 'near':
        // Nearest first, in one list: grouping by state would undo the order.
        return [{ key: 'near', title: '', data: search.shops.map((r): Row => r) }]
      default:
        return []
    }
  }, [search])

  let summary: string
  switch (search.kind) {
    case 'near':
      summary = `Closest to ${search.place}`
      break
    case 'match':
      summary = `${plural(search.shops.length)} found`
      break
    case 'partial-zip':
      summary = 'Keep going: type all 5 digits of the ZIP code'
      break
    default:
      summary = plural(LOCATIONS.length)
  }
  const searching = search.kind !== 'all' && search.kind !== 'partial-zip'
  const clear = () => setQuery('')

  return (
    <SectionList
      sections={sections}
      keyExtractor={(r) => r.location.id}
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
              placeholder="Town, city or ZIP code"
              placeholderTextColor={colors.inkMute}
              style={styles.input}
              autoCorrect={false}
              autoCapitalize="words"
              returnKeyType="search"
              clearButtonMode="never"
              accessibilityLabel="Find the closest location by town, city, state or ZIP code"
            />
            {query ? (
              <Pressable
                onPress={clear}
                hitSlop={12}
                accessibilityRole="button"
                accessibilityLabel="Clear search"
                style={styles.clear}
              >
                <Ionicons name="close-circle" size={22} color={colors.inkMute} />
              </Pressable>
            ) : null}
          </View>
          {search.kind !== 'none' && search.kind !== 'unknown-zip' ? (
            <Text style={[styles.count, search.kind === 'near' && styles.countNear]} accessibilityLiveRegion="polite">
              {summary}
            </Text>
          ) : null}
        </View>
      }
      renderSectionHeader={({ section }) => (section.title ? <Text style={styles.sectionTitle}>{section.title}</Text> : null)}
      renderItem={({ item }) => (
        <LocationRow
          location={item.location}
          miles={item.miles}
          mode={mode}
          selected={item.location.id === selectedId}
          onPress={() => onPressLocation(item.location)}
        />
      )}
      ItemSeparatorComponent={() => <View style={{ height: space.md }} />}
      ListEmptyComponent={
        <View style={styles.empty} accessibilityLiveRegion="polite">
          <Text style={styles.emptyTitle}>
            {search.kind === 'unknown-zip'
              ? `We couldn't find the ZIP code ${search.zip}`
              : `We couldn't find “${query.trim()}”`}
          </Text>
          <Text style={styles.emptyBody}>Try your town, a city, a state like “NJ”, or a 5-digit ZIP code.</Text>
        </View>
      }
      ListFooterComponent={
        searching ? (
          <View style={styles.showAll}>
            <Button label={`Show all ${plural(LOCATIONS.length)}`} variant="quiet" icon="list" onPress={clear} />
          </View>
        ) : showComingSoon && COMING_SOON.length ? (
          <View style={styles.soon}>
            <Text style={styles.sectionTitle}>Coming soon</Text>
            <Text style={styles.soonBody}>{COMING_SOON.map((c) => `${c.city}, ${c.state}`).join('  ·  ')}</Text>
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
  input: { flex: 1, fontFamily: fonts.bodySemi, fontSize: 17, color: colors.ink, paddingVertical: 12 },
  clear: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
  count: { fontFamily: fonts.bodySemi, fontSize: 13, color: colors.inkMute, paddingHorizontal: space.xs },
  countNear: { fontFamily: fonts.bodyHeavy, fontSize: 15, color: colors.ink, marginBottom: space.xs },
  sectionTitle: {
    fontFamily: fonts.display,
    fontSize: 22,
    letterSpacing: 0.4,
    textTransform: 'uppercase',
    color: colors.ink,
    marginTop: space.xl,
    marginBottom: space.md,
  },
  empty: { paddingVertical: space.xxxl, alignItems: 'center', gap: space.sm },
  emptyTitle: { fontFamily: fonts.bodyHeavy, fontSize: 17, color: colors.ink, textAlign: 'center' },
  emptyBody: { fontFamily: fonts.body, fontSize: 15, color: colors.inkMute, textAlign: 'center', lineHeight: 21 },
  showAll: { marginTop: space.xl },
  soon: { marginTop: space.md },
  soonBody: { fontFamily: fonts.bodySemi, fontSize: 15, lineHeight: 24, color: colors.inkSoft },
})
