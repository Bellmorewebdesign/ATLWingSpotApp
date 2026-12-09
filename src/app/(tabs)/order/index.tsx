import Ionicons from '@expo/vector-icons/Ionicons'
import { Image } from 'expo-image'
import { router } from 'expo-router'
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native'
import { Button } from '../../../components/Button'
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

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.banner}>
        <Image
          source={ORDER_BANNER.source}
          style={{ width: '100%', height: 150 }}
          contentFit="cover"
          accessibilityLabel={ORDER_BANNER.alt}
          accessible
        />
      </View>

      {!loc ? (
        <View style={styles.block}>
          <Text style={styles.h1} accessibilityRole="header">
            Where are you ordering from?
          </Text>
          <Text style={styles.body}>
            Pick your ATL Wing Spot first. We'll remember it on this phone for next time.
          </Text>
          <Button label="Choose a location" icon="location" size="lg" onPress={chooseLocation} />
        </View>
      ) : (
        <View style={styles.block}>
          <Text style={styles.label}>You're ordering from</Text>

          <View style={styles.storeCard} accessible accessibilityLabel={`You're ordering from ATL Wing Spot ${loc.name}, ${loc.street}, ${loc.city}, ${loc.state} ${loc.zip}.`}>
            <View style={styles.storeIcon}>
              <Ionicons name="storefront" size={26} color={colors.ink} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.storeName}>ATL Wing Spot {loc.name}</Text>
              <Text style={styles.storeAddr}>{loc.street}</Text>
              <Text style={styles.storeAddr}>
                {loc.city}, {loc.state} {loc.zip}
              </Text>
              {loc.hours ? <Text style={styles.storeHours}>{loc.hours}</Text> : null}
            </View>
          </View>

          <Pressable
            onPress={chooseLocation}
            style={({ pressed }) => [styles.change, pressed && { opacity: 0.7 }]}
            accessibilityRole="button"
            accessibilityLabel="Change location"
          >
            <Ionicons name="swap-horizontal" size={18} color={colors.orangeDeep} />
            <Text style={styles.changeText}>Change location</Text>
          </Pressable>

          {loc.order ? (
            <>
              <Button
                label="Order on Snackpass"
                icon="open-outline"
                size="lg"
                hint="Opens in your browser"
                onPress={() => openExternal(loc.order!.url, 'Snackpass')}
                accessibilityHint={`Opens ATL Wing Spot's Snackpass ordering page in your browser`}
              />
              {loc.order.scope === 'brand' ? (
                <View style={styles.tip}>
                  <Ionicons name="information-circle" size={22} color={colors.cyanInk} />
                  <Text style={styles.tipText}>
                    Snackpass opens on ATL Wing Spot's ordering page. Choose{' '}
                    <Text style={styles.tipStrong}>
                      {loc.name} ({loc.street})
                    </Text>{' '}
                    there before you add items.
                  </Text>
                </View>
              ) : null}
            </>
          ) : (
            <View style={styles.unavailable}>
              <Ionicons name="alert-circle" size={22} color={colors.inkMute} />
              <View style={{ flex: 1, gap: 4 }}>
                <Text style={styles.unavailableTitle}>Online ordering unavailable</Text>
                <Text style={styles.unavailableBody}>
                  We don't have a verified ordering link for this location yet.
                  {loc.phone ? ' You can call the shop instead.' : ''}
                </Text>
              </View>
            </View>
          )}

          <View style={styles.secondary}>
            <Button
              label="Directions"
              icon="navigate"
              variant="quiet"
              style={{ flex: 1 }}
              onPress={() => openExternal(directionsUrl(loc), 'Maps')}
            />
            {telUrl(loc.phone) ? (
              <Button
                label="Call"
                icon="call"
                variant="quiet"
                style={{ flex: 1 }}
                onPress={() => openExternal(telUrl(loc.phone)!, 'the phone app')}
                accessibilityHint={`Calls ${loc.phone}`}
              />
            ) : null}
          </View>
        </View>
      )}

      <Text style={styles.footnote}>
        Ordering and payment happen on Snackpass. This app doesn't take payments or store card details.
      </Text>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.cream },
  center: { alignItems: 'center', justifyContent: 'center' },
  content: { paddingBottom: space.xxxl },
  banner: { backgroundColor: colors.paper },
  block: { paddingHorizontal: space.xl, paddingTop: space.xl, gap: space.lg },
  h1: { fontFamily: fonts.display, fontSize: 36, lineHeight: 44, textTransform: 'uppercase', color: colors.ink },
  body: { fontFamily: fonts.body, fontSize: 16, lineHeight: 23, color: colors.inkSoft },
  label: { fontFamily: fonts.bodyHeavy, fontSize: 13, letterSpacing: 1, textTransform: 'uppercase', color: colors.orangeDeep },
  storeCard: {
    flexDirection: 'row',
    gap: space.lg,
    backgroundColor: colors.paper,
    borderRadius: radius.lg,
    padding: space.lg,
    borderWidth: 2,
    borderColor: colors.cyan,
    marginTop: -space.sm,
  },
  storeIcon: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: colors.cyan,
    alignItems: 'center',
    justifyContent: 'center',
  },
  storeName: { fontFamily: fonts.display, fontSize: 24, lineHeight: 30, textTransform: 'uppercase', color: colors.ink },
  storeAddr: { fontFamily: fonts.bodySemi, fontSize: 16, lineHeight: 22, color: colors.inkSoft },
  storeHours: { fontFamily: fonts.bodySemi, fontSize: 13, lineHeight: 18, color: colors.cyanInk, marginTop: 6 },
  change: { flexDirection: 'row', alignItems: 'center', gap: 6, alignSelf: 'flex-start', minHeight: 44, marginTop: -space.sm },
  changeText: { fontFamily: fonts.bodyHeavy, fontSize: 15, color: colors.orangeDeep },
  tip: {
    flexDirection: 'row',
    gap: space.md,
    backgroundColor: colors.cyanTint,
    borderRadius: radius.md,
    padding: space.lg,
  },
  tipText: { flex: 1, fontFamily: fonts.body, fontSize: 15, lineHeight: 21, color: colors.ink },
  tipStrong: { fontFamily: fonts.bodyHeavy },
  unavailable: {
    flexDirection: 'row',
    gap: space.md,
    backgroundColor: colors.creamDeep,
    borderRadius: radius.md,
    padding: space.lg,
  },
  unavailableTitle: { fontFamily: fonts.bodyHeavy, fontSize: 16, color: colors.ink },
  unavailableBody: { fontFamily: fonts.body, fontSize: 15, lineHeight: 21, color: colors.inkSoft },
  secondary: { flexDirection: 'row', gap: space.md },
  footnote: {
    fontFamily: fonts.body,
    fontSize: 12,
    lineHeight: 17,
    color: colors.inkMute,
    textAlign: 'center',
    paddingHorizontal: space.xxl,
    marginTop: space.xxl,
  },
})
