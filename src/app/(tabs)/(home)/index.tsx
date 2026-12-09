import Ionicons from '@expo/vector-icons/Ionicons'
import { Image } from 'expo-image'
import { router } from 'expo-router'
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { Button } from '../../../components/Button'
import { BRAND_FACTS, FEATURED, HERO_IMAGE, LOGO, TAGLINE } from '../../../data/brand'
import { useSelectedLocation } from '../../../lib/selectedLocation'
import { colors, fonts, radius, space } from '../../../theme'

export default function HomeScreen() {
  const insets = useSafeAreaInsets()
  const { location } = useSelectedLocation()

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={{ paddingTop: insets.top + space.md, paddingBottom: space.xxxl }}
    >
      <View style={styles.pad}>
        <Image
          source={LOGO}
          style={styles.logo}
          contentFit="contain"
          accessibilityLabel="ATL Wing Spot"
          accessible
          accessibilityRole="image"
        />

        <View style={styles.facts} accessibilityRole="text" accessible accessibilityLabel={BRAND_FACTS.join(', ')}>
          {BRAND_FACTS.map((f) => (
            <View key={f} style={styles.factPill}>
              <Text style={styles.fact}>{f}</Text>
            </View>
          ))}
        </View>

        <Text style={styles.tagline} accessibilityRole="header">
          {TAGLINE}
        </Text>
      </View>

      <View style={styles.heroCard}>
        <Image
          source={HERO_IMAGE.source}
          style={[styles.hero, { aspectRatio: HERO_IMAGE.aspectRatio }]}
          contentFit="cover"
          transition={200}
          accessibilityLabel={HERO_IMAGE.alt}
          accessible
        />
      </View>

      <View style={[styles.pad, styles.actions]}>
        <Button
          label="Order Now"
          icon="bag-handle"
          size="lg"
          onPress={() => router.navigate('/order')}
          accessibilityHint="Choose your location and order on Snackpass"
        />
        <Button
          label="Find a Location"
          icon="location"
          variant="outline"
          size="lg"
          onPress={() => router.navigate('/locations')}
        />

        {location ? (
          <Pressable
            onPress={() => router.navigate({ pathname: '/locations/[id]', params: { id: location.id } })}
            style={({ pressed }) => [styles.mySpot, pressed && { opacity: 0.85 }]}
            accessibilityRole="button"
            accessibilityLabel={`Your location: ${location.name}, ${location.street}. Shows details.`}
          >
            <Ionicons name="storefront" size={22} color={colors.cyanInk} />
            <View style={{ flex: 1 }}>
              <Text style={styles.mySpotLabel}>Your spot</Text>
              <Text style={styles.mySpotName}>
                {location.name} · {location.street}
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={colors.cyanInk} />
          </Pressable>
        ) : null}
      </View>

      <View style={styles.sectionHead}>
        <Text style={styles.sectionTitle}>What we're known for</Text>
        <Pressable
          onPress={() => router.navigate('/menu')}
          hitSlop={10}
          accessibilityRole="button"
          accessibilityLabel="See the full menu"
          style={styles.seeAll}
        >
          <Text style={styles.seeAllText}>Full menu</Text>
          <Ionicons name="arrow-forward" size={16} color={colors.orangeDeep} />
        </Pressable>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.carousel}
        decelerationRate="fast"
        snapToInterval={CARD_W + space.md}
      >
        {FEATURED.map((d) => (
          <Pressable
            key={d.name}
            onPress={() => router.navigate({ pathname: '/menu', params: { category: d.category } })}
            style={({ pressed }) => [styles.card, pressed && { opacity: 0.9 }]}
            accessibilityRole="button"
            accessibilityLabel={`${d.name}. ${d.line}`}
            accessibilityHint="Opens this part of the menu"
          >
            <Image source={d.image} style={styles.cardImg} contentFit="cover" transition={200} />
            <View style={styles.cardBody}>
              <Text style={styles.cardName}>{d.name}</Text>
              <Text style={styles.cardLine} numberOfLines={3}>
                {d.line}
              </Text>
            </View>
          </Pressable>
        ))}
      </ScrollView>
    </ScrollView>
  )
}

const CARD_W = 248

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.cream },
  pad: { paddingHorizontal: space.xl },
  logo: { width: 176, height: 77, alignSelf: 'flex-start' },
  facts: { flexDirection: 'row', flexWrap: 'wrap', gap: space.sm, marginTop: space.lg },
  factPill: { backgroundColor: colors.paper, borderRadius: radius.pill, paddingHorizontal: 10, paddingVertical: 5 },
  fact: { fontFamily: fonts.bodyHeavy, fontSize: 12, letterSpacing: 0.5, textTransform: 'uppercase', color: colors.ink },
  tagline: {
    fontFamily: fonts.display,
    fontSize: 64,
    lineHeight: 72,
    textTransform: 'uppercase',
    color: colors.ink,
    marginTop: space.sm,
  },
  heroCard: {
    marginHorizontal: space.lg,
    marginTop: space.sm,
    borderRadius: radius.lg,
    overflow: 'hidden',
    backgroundColor: colors.paper,
  },
  hero: { width: '100%' },
  actions: { gap: space.md, marginTop: space.xl },
  mySpot: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
    backgroundColor: colors.cyanTint,
    borderRadius: radius.md,
    padding: space.lg,
    marginTop: space.xs,
  },
  mySpotLabel: { fontFamily: fonts.bodyHeavy, fontSize: 11, letterSpacing: 0.8, textTransform: 'uppercase', color: colors.cyanInk },
  mySpotName: { fontFamily: fonts.bodyBold, fontSize: 16, color: colors.ink, marginTop: 2 },
  sectionHead: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: space.xl,
    marginTop: space.xxxl,
    marginBottom: space.md,
  },
  sectionTitle: { fontFamily: fonts.display, fontSize: 26, textTransform: 'uppercase', color: colors.ink },
  seeAll: { flexDirection: 'row', alignItems: 'center', gap: 4, minHeight: 44 },
  seeAllText: { fontFamily: fonts.bodyHeavy, fontSize: 15, color: colors.orangeDeep },
  carousel: { paddingHorizontal: space.xl, gap: space.md },
  card: { width: CARD_W, backgroundColor: colors.paper, borderRadius: radius.lg, overflow: 'hidden' },
  cardImg: { width: '100%', height: 170, backgroundColor: colors.paper },
  cardBody: { padding: space.lg, gap: 4 },
  cardName: { fontFamily: fonts.display, fontSize: 22, textTransform: 'uppercase', color: colors.ink },
  cardLine: { fontFamily: fonts.body, fontSize: 14, lineHeight: 20, color: colors.inkSoft },
})
