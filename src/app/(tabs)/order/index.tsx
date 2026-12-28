import Ionicons from '@expo/vector-icons/Ionicons'
import { useEffect, useMemo, useRef, useState } from 'react'
import {
  ActivityIndicator,
  Keyboard,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  type ScrollViewInstance,
} from 'react-native'
import { Button } from '../../../components/Button'
import { LocationCard } from '../../../components/LocationCard'
import { COMING_SOON, LOCATIONS, STATES, type Location } from '../../../data/locations'
import {
  findTowns,
  findZip,
  guessTowns,
  isTownName,
  milesLabel,
  shopsNear,
  warmUp,
  type Place,
} from '../../../lib/nearest'
import { searchLocations } from '../../../lib/search'
import { useSelectedLocation } from '../../../lib/selectedLocation'
import { colors, fonts, radius, space, TOUCH } from '../../../theme'

const CLOSEST = 3
const FAR = 50

export default function OrderScreen() {
  const { location: mine, ready, select } = useSelectedLocation()
  const scroll = useRef<ScrollViewInstance>(null)
  const [query, setQuery] = useState('')
  const [picked, setPicked] = useState<Place | null>(null)
  const [showAll, setShowAll] = useState(false)
  // Cards the guest opened or closed; anything else follows the default.
  const [toggled, setToggled] = useState<Record<string, boolean>>({})

  // Read the ZIP table shortly after the page appears, so typing stays smooth.
  useEffect(() => {
    const t = setTimeout(warmUp, 400)
    return () => clearTimeout(t)
  }, [])

  const text = query.trim()
  const zip = text.match(/\b\d{5}\b/)?.[0]
  const place = useMemo(() => picked ?? (zip ? findZip(zip) : null), [picked, zip])
  const near = useMemo(() => (place ? shopsNear(place) : []), [place])

  // The closest few, leaving out shops hours away unless nothing is nearer.
  const shown = showAll ? near : near.filter((n, i) => i === 0 || n.miles <= FAR).slice(0, CLOSEST)

  const typing = !!text && !place
  const isNumber = /^\d+$/.test(text)
  const matches = useMemo(() => (typing && !isNumber ? searchLocations(LOCATIONS, text) : []), [typing, isNumber, text])
  // When shops match by name or area ("Long Island"), towns far from any shop are just noise.
  const towns = useMemo(
    () => (typing && !isNumber ? findTowns(text, matches.length ? FAR : undefined) : []),
    [typing, isNumber, text, matches],
  )
  const guesses = useMemo(
    () => (typing && !isNumber && !towns.length && !matches.length ? guessTowns(text) : []),
    [typing, isNumber, text, towns, matches],
  )
  const options = towns.length ? towns : guesses

  const change = (next: string) => {
    setQuery(next)
    setPicked(null)
    setShowAll(false)
    setToggled({})
  }
  const pick = (p: Place) => {
    change(p.label)
    setPicked(p)
    Keyboard.dismiss()
  }

  const card = (l: Location, openByDefault: boolean, distance?: string) => {
    const open = toggled[l.id] ?? openByDefault
    return (
      <LocationCard
        key={l.id}
        location={l}
        mine={l.id === mine?.id}
        open={open}
        distance={distance}
        onToggle={() => setToggled((t) => ({ ...t, [l.id]: !open }))}
        onSave={() => {
          if (l.id === mine?.id) return
          select(l.id)
          setToggled((t) => ({ ...t, [l.id]: true }))
          // Without a search, the saved shop moves to the top of the page.
          if (!text) scroll.current?.scrollTo({ y: 0, animated: true })
        }}
      />
    )
  }

  if (!ready) {
    return (
      <View style={[styles.screen, styles.center]}>
        <ActivityIndicator color={colors.orange} />
      </View>
    )
  }

  return (
    <ScrollView
      ref={scroll}
      style={styles.screen}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
      keyboardDismissMode="on-drag"
      automaticallyAdjustKeyboardInsets
    >
      <View style={styles.search}>
        <Ionicons name="search" size={20} color={colors.inkMute} />
        <TextInput
          value={query}
          onChangeText={change}
          onSubmitEditing={() => {
            // Shops that match an area beat a town that merely starts the same way.
            const best = options[0]
            if (best && (!matches.length || isTownName(best, text))) pick(best)
          }}
          placeholder="Enter your town or ZIP code"
          placeholderTextColor={colors.inkMute}
          style={styles.input}
          maxFontSizeMultiplier={1.3}
          autoCorrect={false}
          autoCapitalize="words"
          returnKeyType="search"
          clearButtonMode="never"
          accessibilityLabel="Enter your town or ZIP code"
        />
        {query ? (
          <Pressable
            onPress={() => change('')}
            hitSlop={4}
            accessibilityRole="button"
            accessibilityLabel="Clear search"
            style={styles.clear}
          >
            <Ionicons name="close-circle" size={22} color={colors.inkMute} />
          </Pressable>
        ) : null}
      </View>

      {options.length ? (
        <View style={styles.options}>
          {guesses.length ? <Text style={styles.optionsHint}>Did you mean</Text> : null}
          {options.map((p, i) => (
            <Pressable
              key={p.label}
              onPress={() => pick(p)}
              accessibilityRole="button"
              accessibilityHint="Shows the closest locations"
              style={({ pressed }) => [styles.option, i > 0 && styles.optionLine, pressed && { opacity: 0.6 }]}
            >
              <Ionicons name="location-outline" size={20} color={colors.cyanDeep} />
              <Text style={styles.optionText} maxFontSizeMultiplier={1.3}>
                {p.label}
              </Text>
            </Pressable>
          ))}
        </View>
      ) : null}

      {place ? (
        <>
          <Heading>{`Closest to ${place.label}`}</Heading>
          {near.length && near[0].miles > FAR ? (
            <Text style={styles.note} maxFontSizeMultiplier={1.4}>
              There is no ATL Wing Spot within {FAR} miles of you.
            </Text>
          ) : null}
          <View style={styles.cards}>{shown.map((n, i) => card(n.location, i === 0, milesLabel(n.miles, place)))}</View>
          {!showAll ? (
            <Button
              label="Show All Locations"
              variant="outline"
              style={styles.showAll}
              onPress={() => setShowAll(true)}
            />
          ) : null}
        </>
      ) : typing ? (
        matches.length ? (
          <>
            <Heading>Locations</Heading>
            <View style={styles.cards}>{matches.map((l) => card(l, matches.length === 1))}</View>
          </>
        ) : !options.length ? (
          <Text style={[styles.note, styles.noteTop]} accessibilityLiveRegion="polite" maxFontSizeMultiplier={1.4}>
            {isNumber && text.length < 5
              ? 'Enter all 5 digits of your ZIP code.'
              : isNumber
                ? `We couldn't find ZIP code ${text}. Check the number or try your town.`
                : `We couldn't find "${text}". Check the spelling or try your ZIP code.`}
          </Text>
        ) : null
      ) : (
        <>
          {mine ? <View style={[styles.cards, styles.mine]}>{card(mine, true)}</View> : null}
          {STATES.map((s) => {
            const shops = LOCATIONS.filter((l) => l.state === s.id && l.id !== mine?.id)
            return shops.length ? (
              <View key={s.id}>
                <Heading>{s.label}</Heading>
                <View style={styles.cards}>{shops.map((l) => card(l, false))}</View>
              </View>
            ) : null
          })}
          {COMING_SOON.length ? (
            <>
              <Heading>Coming soon</Heading>
              <View style={styles.soonList}>
                {COMING_SOON.map((c) => (
                  <View key={c.city + c.state} style={styles.soonChip}>
                    <Text style={styles.soonText} maxFontSizeMultiplier={1.4}>
                      {c.city}, {c.state}
                    </Text>
                  </View>
                ))}
              </View>
            </>
          ) : null}
        </>
      )}
    </ScrollView>
  )
}

function Heading({ children }: { children: string }) {
  return (
    <Text style={styles.heading} accessibilityRole="header" maxFontSizeMultiplier={1.3}>
      {children}
    </Text>
  )
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.cream },
  center: { alignItems: 'center', justifyContent: 'center' },
  content: { paddingHorizontal: space.lg, paddingTop: space.sm, paddingBottom: space.xxxl },
  search: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.sm,
    minHeight: TOUCH + 6,
    backgroundColor: colors.paper,
    borderRadius: radius.pill,
    paddingLeft: space.lg,
    paddingRight: space.sm,
    borderWidth: 2,
    borderColor: colors.ink,
  },
  input: { flex: 1, minWidth: 0, fontFamily: fonts.bodySemi, fontSize: 17, color: colors.ink, paddingVertical: 12 },
  clear: { width: 40, height: 44, alignItems: 'center', justifyContent: 'center' },
  options: { backgroundColor: colors.paper, borderRadius: radius.lg, paddingHorizontal: space.lg, marginTop: space.sm },
  optionsHint: {
    fontFamily: fonts.bodySemi,
    fontSize: 13,
    lineHeight: 18,
    color: colors.inkMute,
    paddingTop: space.md,
  },
  option: { flexDirection: 'row', alignItems: 'center', gap: space.md, minHeight: TOUCH },
  optionLine: { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.line },
  optionText: { flex: 1, fontFamily: fonts.bodyBold, fontSize: 16, lineHeight: 22, color: colors.ink },
  heading: {
    fontFamily: fonts.display,
    fontSize: 24,
    lineHeight: 31,
    textTransform: 'uppercase',
    color: colors.ink,
    marginTop: space.xxl,
    marginBottom: space.md,
  },
  cards: { gap: space.md },
  mine: { marginTop: space.lg },
  note: { fontFamily: fonts.bodySemi, fontSize: 15, lineHeight: 21, color: colors.inkSoft, marginBottom: space.md },
  noteTop: { marginTop: space.lg, paddingHorizontal: space.sm },
  showAll: { marginTop: space.lg },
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
