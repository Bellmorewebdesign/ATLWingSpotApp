import Ionicons from '@expo/vector-icons/Ionicons'
import { Image } from 'expo-image'
import { router } from 'expo-router'
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native'
import { Button } from '../../../components/Button'
import { HoursList } from '../../../components/HoursList'
import { ORDER_BANNER } from '../../../data/brand'
import { directionsUrl, openExternal, telUrl } from '../../../lib/links'
import { useSelectedLocation } from '../../../lib/selectedLocation'
import { colors, fonts, radius, space } from '../../../theme'

export default function OrderScreen() {
  const { location: loc, ready } = useSelectedLocation()

  if (!ready) {
    return (
      <View style={[styles.screen, styles.center]}>
        <ActivityIndicator color={colors.orange} />
      </View>
    )
  }

  const chooseLocation = () => router.push('/order/choose')
  const tel = loc ? telUrl(loc.phone) : null

  if (!loc) {
    return (
      <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
        <Image
          source={ORDER_BANNER.source}
          style={styles.bannerLarge}
          contentFit="cover"
          accessibilityLabel={ORDER_BANNER.alt}
          accessible
        />
        <View style={styles.block}>
          <Text style={styles.h1} accessibilityRole="header" maxFontSizeMultiplier={1.2}>
            Choose a Location
          </Text>
          <Text style={styles.body} maxFontSizeMultiplier={1.4}>
            Select the ATL Wing Spot you want to order from. Your choice is saved for next time.
          </Text>
          <Button label="Choose a Location" icon="location-outline" size="lg" onPress={chooseLocation} />
        </View>
      </ScrollView>
    )
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Image
        source={ORDER_BANNER.source}
        style={styles.banner}
        contentFit="cover"
        accessibilityLabel={ORDER_BANNER.alt}
        accessible
      />

      <View style={styles.block}>
        <View
          style={styles.storeCard}
          accessible
          accessibilityLabel={`Ordering from ATL Wing Spot ${loc.name}, ${loc.street}, ${loc.city}, ${loc.state}`}
        >
          <View style={styles.storeTop}>
            <Text style={styles.label} maxFontSizeMultiplier={1.2}>
              Ordering from
            </Text>
            <Pressable
              onPress={chooseLocation}
              hitSlop={10}
              style={({ pressed }) => [styles.change, pressed && { opacity: 0.6 }]}
              accessibilityRole="button"
              accessibilityLabel="Change location"
            >
              <Text style={styles.changeText} maxFontSizeMultiplier={1.3}>
                Change
              </Text>
            </Pressable>
          </View>
          <Text style={styles.storeName} maxFontSizeMultiplier={1.2}>
            {loc.name}
          </Text>
          <Text style={styles.storeAddr} maxFontSizeMultiplier={1.4}>
            {loc.street}, {loc.city}, {loc.state} {loc.zip}
          </Text>
          <View style={styles.storeHours}>
            <HoursList hours={loc.hours} />
          </View>
        </View>

        {loc.order ? (
          <>
            <Button
              label="Order Now"
              icon="bag-handle"
              size="lg"
              onPress={() => openExternal(loc.order!.url, 'Snackpass')}
              accessibilityHint={`Opens the ${loc.name} menu on Snackpass in your browser`}
            />
            {loc.order.scope === 'brand' ? (
              <View style={styles.note}>
                <Ionicons name="information-circle-outline" size={20} color={colors.cyanInk} />
                <Text style={styles.noteText} maxFontSizeMultiplier={1.4}>
                  When Snackpass opens, select <Text style={styles.noteStrong}>{loc.name}</Text> ({loc.street})
                  before you order.
                </Text>
              </View>
            ) : null}
            <Text style={styles.small} maxFontSizeMultiplier={1.4}>
              Orders and payment are completed on Snackpass.
            </Text>
          </>
        ) : (
          <View style={styles.unavailable}>
            <Text style={styles.unavailableTitle} maxFontSizeMultiplier={1.3}>
              Online ordering unavailable
            </Text>
            <Text style={styles.unavailableBody} maxFontSizeMultiplier={1.4}>
              This location does not have online ordering yet.{tel ? ' Please call to place an order.' : ''}
            </Text>
          </View>
        )}

        <View style={styles.row}>
          <Button
            label="Directions"
            icon="navigate-outline"
            variant="quiet"
            style={styles.half}
            onPress={() => openExternal(directionsUrl(loc), 'Maps')}
          />
          {tel ? (
            <Button
              label="Call"
              icon="call-outline"
              variant="quiet"
              style={styles.half}
              onPress={() => openExternal(tel, 'Phone')}
              accessibilityHint={`Calls ${loc.phone}`}
            />
          ) : null}
        </View>
      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.cream },
  center: { alignItems: 'center', justifyContent: 'center' },
  content: { paddingBottom: space.xxxl },
  banner: { width: '100%', height: 120, backgroundColor: colors.paper },
  bannerLarge: { width: '100%', height: 200, backgroundColor: colors.paper },
  block: { paddingHorizontal: space.xl, paddingTop: space.xl, gap: space.lg },
  h1: { fontFamily: fonts.display, fontSize: 34, lineHeight: 42, textTransform: 'uppercase', color: colors.ink },
  body: { fontFamily: fonts.body, fontSize: 16, lineHeight: 23, color: colors.inkSoft, marginTop: -space.sm },
  storeCard: {
    backgroundColor: colors.paper,
    borderRadius: radius.lg,
    padding: space.lg,
    borderWidth: 2,
    borderColor: colors.cyan,
  },
  storeTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  label: { fontFamily: fonts.bodyHeavy, fontSize: 11, lineHeight: 14, letterSpacing: 1, textTransform: 'uppercase', color: colors.cyanInk },
  change: { minHeight: 32, justifyContent: 'center', paddingLeft: space.md },
  changeText: { fontFamily: fonts.bodyHeavy, fontSize: 15, color: colors.orangeDeep },
  storeName: { fontFamily: fonts.display, fontSize: 30, lineHeight: 38, textTransform: 'uppercase', color: colors.ink },
  storeAddr: { fontFamily: fonts.bodySemi, fontSize: 15, lineHeight: 21, color: colors.inkSoft },
  storeHours: { marginTop: space.md, paddingTop: space.md, borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.line },
  note: { flexDirection: 'row', gap: space.sm, backgroundColor: colors.cyanTint, borderRadius: radius.md, padding: space.md },
  noteText: { flex: 1, fontFamily: fonts.body, fontSize: 14, lineHeight: 20, color: colors.ink },
  noteStrong: { fontFamily: fonts.bodyHeavy },
  small: { fontFamily: fonts.body, fontSize: 13, lineHeight: 18, color: colors.inkMute, textAlign: 'center', marginTop: -space.sm },
  unavailable: { backgroundColor: colors.creamDeep, borderRadius: radius.md, padding: space.lg, gap: 4 },
  unavailableTitle: { fontFamily: fonts.bodyHeavy, fontSize: 16, color: colors.ink },
  unavailableBody: { fontFamily: fonts.body, fontSize: 15, lineHeight: 21, color: colors.inkSoft },
  row: { flexDirection: 'row', gap: space.md },
  half: { flex: 1 },
})
