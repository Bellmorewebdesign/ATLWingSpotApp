import Ionicons from '@expo/vector-icons/Ionicons'
import { Image } from 'expo-image'
import { router } from 'expo-router'
import { Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { Button } from '../../../components/Button'
import { BRAND_FACTS, FEATURED, HERO_IMAGE, LOGO, TAGLINE } from '../../../data/brand'
import { useSelectedLocation } from '../../../lib/selectedLocation'
import { colors, fonts, radius, space } from '../../../theme'

const PAD = space.lg
const GAP = space.md

export default function HomeScreen() {
  const insets = useSafeAreaInsets()
  const { width, height } = useWindowDimensions()
  const { location } = useSelectedLocation()

  // Keep the photo short enough that both buttons stay on screen on small phones.
  const heroH = Math.min((width - PAD * 2) / HERO_IMAGE.aspectRatio, height < 700 ? 150 : 230)
  const tileW = (width - PAD * 2 - GAP) / 2

  return (
    // The inset is on the outer view, so content never scrolls under the clock.
    <View style={[styles.screen, { paddingTop: insets.top }]}>
      <ScrollView contentContainerStyle={{ paddingTop: space.md, paddingBottom: space.xxxl }}>
        <View style={styles.pad}>
          <Image source={LOGO} style={styles.logo} contentFit="contain" accessibilityLabel="ATL Wing Spot" accessible />

          <Text style={styles.tagline} accessibilityRole="header" maxFontSizeMultiplier={1.1}>
            {TAGLINE}
          </Text>

          <View style={styles.facts}>
            {BRAND_FACTS.map((f) => (
              <View key={f} style={styles.factPill}>
                <Text style={styles.fact} maxFontSizeMultiplier={1.2}>
                  {f}
                </Text>
              </View>
            ))}
          </View>

          <View style={[styles.heroCard, { height: heroH }]}>
            <Image
              source={HERO_IMAGE.source}
              style={StyleSheet.absoluteFill}
              contentFit="contain"
              transition={200}
              accessibilityLabel={HERO_IMAGE.alt}
              accessible
            />
          </View>

          <View style={styles.actions}>
            <Button label="Order Now" icon="bag-handle" size="lg" onPress={() => router.navigate('/order')} />
            <Button
              label="Find a Location"
              icon="location-outline"
              variant="outline"
              size="lg"
              onPress={() => router.navigate('/locations')}
            />
          </View>

          {location ? (
            <Pressable
              // withAnchor puts the list underneath, so there is always a back button.
              onPress={() =>
                router.navigate({ pathname: '/locations/[id]', params: { id: location.id } }, { withAnchor: true })
              }
              style={({ pressed }) => [styles.mySpot, pressed && { opacity: 0.8 }]}
              accessibilityRole="button"
              accessibilityLabel={`My location: ${location.name}, ${location.street}`}
            >
              <View style={styles.mySpotIcon}>
                <Ionicons name="storefront-outline" size={20} color={colors.cyanInk} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.mySpotLabel} maxFontSizeMultiplier={1.2}>
                  My location
                </Text>
                <Text style={styles.mySpotName} maxFontSizeMultiplier={1.3}>
                  {location.name}
                </Text>
                <Text style={styles.mySpotAddr} maxFontSizeMultiplier={1.3}>
                  {location.street}, {location.city}
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color={colors.inkMute} />
            </Pressable>
          ) : null}

          <View style={styles.sectionHead}>
            <Text style={styles.sectionTitle} accessibilityRole="header" maxFontSizeMultiplier={1.2}>
              Menu Favorites
            </Text>
            <Pressable
              onPress={() => router.navigate('/menu')}
              hitSlop={8}
              accessibilityRole="button"
              accessibilityLabel="View full menu"
              style={styles.seeAll}
            >
              <Text style={styles.seeAllText} maxFontSizeMultiplier={1.3}>
                View Menu
              </Text>
              <Ionicons name="chevron-forward" size={16} color={colors.orangeDeep} />
            </Pressable>
          </View>

          <View style={styles.grid}>
            {FEATURED.map((d) => (
              <Pressable
                key={d.name}
                onPress={() => router.navigate({ pathname: '/menu', params: { category: d.category, at: Date.now() } })}
                style={({ pressed }) => [styles.tile, { width: tileW }, pressed && { opacity: 0.85 }]}
                accessibilityRole="button"
                accessibilityLabel={d.name}
                accessibilityHint="Opens this section of the menu"
              >
                <Image source={d.image} style={styles.tileImg} contentFit="cover" transition={200} />
                <Text style={styles.tileName} numberOfLines={2} maxFontSizeMultiplier={1.3}>
                  {d.name}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.cream },
  pad: { paddingHorizontal: PAD },
  logo: { width: 150, height: 66, alignSelf: 'flex-start' },
  tagline: {
    fontFamily: fonts.display,
    fontSize: 52,
    lineHeight: 62,
    textTransform: 'uppercase',
    color: colors.ink,
    marginTop: space.md,
  },
  facts: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: space.xs },
  factPill: { backgroundColor: colors.paper, borderRadius: radius.pill, paddingHorizontal: 10, paddingVertical: 5 },
  fact: {
    fontFamily: fonts.bodyHeavy,
    fontSize: 11,
    lineHeight: 14,
    letterSpacing: 0.4,
    textTransform: 'uppercase',
    color: colors.ink,
  },
  heroCard: {
    marginTop: space.lg,
    borderRadius: radius.lg,
    overflow: 'hidden',
    backgroundColor: colors.paper,
  },
  actions: { gap: space.md, marginTop: space.lg },
  mySpot: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
    backgroundColor: colors.paper,
    borderRadius: radius.md,
    padding: space.lg,
    marginTop: space.lg,
  },
  mySpotIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.cyanTint,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mySpotLabel: {
    fontFamily: fonts.bodyHeavy,
    fontSize: 11,
    lineHeight: 14,
    letterSpacing: 0.6,
    textTransform: 'uppercase',
    color: colors.cyanInk,
  },
  mySpotName: { fontFamily: fonts.bodyHeavy, fontSize: 16, lineHeight: 21, color: colors.ink, marginTop: 2 },
  mySpotAddr: { fontFamily: fonts.body, fontSize: 14, lineHeight: 19, color: colors.inkSoft },
  sectionHead: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: space.xxxl,
    marginBottom: space.md,
  },
  sectionTitle: {
    fontFamily: fonts.display,
    fontSize: 26,
    lineHeight: 32,
    textTransform: 'uppercase',
    color: colors.ink,
  },
  seeAll: { flexDirection: 'row', alignItems: 'center', gap: 2, minHeight: 44, paddingLeft: space.sm },
  seeAllText: { fontFamily: fonts.bodyHeavy, fontSize: 15, color: colors.orangeDeep },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: GAP },
  tile: { backgroundColor: colors.paper, borderRadius: radius.md, overflow: 'hidden' },
  tileImg: { width: '100%', aspectRatio: 1.25, backgroundColor: colors.paper },
  tileName: {
    fontFamily: fonts.bodyHeavy,
    fontSize: 15,
    lineHeight: 20,
    color: colors.ink,
    paddingHorizontal: space.md,
    paddingTop: space.sm,
    paddingBottom: space.md,
  },
})
