import Ionicons from '@expo/vector-icons/Ionicons'
import { router, Stack, useLocalSearchParams } from 'expo-router'
import type { ComponentProps } from 'react'
import { ScrollView, StyleSheet, Text, View } from 'react-native'
import { Button } from '../../../components/Button'
import { LOCATIONS } from '../../../data/locations'
import { directionsUrl, fullAddress, openExternal, stateName, telUrl } from '../../../lib/links'
import { useSelectedLocation } from '../../../lib/selectedLocation'
import { colors, displayLineHeight, fonts, radius, space } from '../../../theme'

export default function LocationDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>()
  const loc = LOCATIONS.find((l) => l.id === id)
  const { location: selected, select } = useSelectedLocation()

  if (!loc) {
    return (
      <View style={[styles.screen, styles.missing]}>
        <Stack.Screen options={{ title: 'Location' }} />
        <Text style={styles.missingText}>We couldn't find that location.</Text>
        <Button label="See all locations" variant="outline" onPress={() => router.back()} />
      </View>
    )
  }

  const isMine = selected?.id === loc.id
  const tel = telUrl(loc.phone)

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Stack.Screen options={{ title: loc.name }} />

      <Text style={styles.kicker}>{stateName(loc.state)}</Text>
      <Text style={styles.title} accessibilityRole="header">
        {loc.name}
      </Text>
      {isMine ? (
        <View style={styles.badge}>
          <Ionicons name="checkmark-circle" size={16} color={colors.ink} />
          <Text style={styles.badgeText}>Your spot</Text>
        </View>
      ) : null}

      <View style={styles.card}>
        <InfoRow icon="location-outline" label="Address" value={`${loc.street}\n${loc.city}, ${loc.state} ${loc.zip}`} />
        <View style={styles.divider} />
        <InfoRow icon="time-outline" label="Hours" value={loc.hours ?? 'Hours not listed yet'} muted={!loc.hours} />
        {loc.phone ? (
          <>
            <View style={styles.divider} />
            <InfoRow icon="call-outline" label="Phone" value={loc.phone} />
          </>
        ) : null}
      </View>

      <View style={styles.actions}>
        <Button
          label="Directions"
          icon="navigate"
          variant="secondary"
          onPress={() => openExternal(directionsUrl(loc), 'Maps')}
          accessibilityHint={`Opens Maps with directions to ${fullAddress(loc)}`}
        />
        {tel ? (
          <Button
            label={`Call ${loc.phone}`}
            icon="call"
            variant="quiet"
            onPress={() => openExternal(tel, 'the phone app')}
          />
        ) : null}
        {loc.orderUrl ? (
          <Button
            label={isMine ? 'Order from this location' : 'Order from here'}
            icon="bag-handle"
            onPress={() => {
              select(loc.id)
              router.navigate('/order')
            }}
            accessibilityHint="Makes this your location and opens the Order tab"
          />
        ) : (
          <Text style={styles.unavailable}>Online ordering isn't available for this location in the app yet.</Text>
        )}
        {!isMine ? (
          <Button label="Make this my location" icon="star-outline" variant="outline" onPress={() => select(loc.id)} />
        ) : null}
      </View>
    </ScrollView>
  )
}

function InfoRow({
  icon,
  label,
  value,
  muted,
}: {
  icon: ComponentProps<typeof Ionicons>['name']
  label: string
  value: string
  muted?: boolean
}) {
  return (
    <View style={styles.infoRow} accessible accessibilityLabel={`${label}: ${value}`}>
      <Ionicons name={icon} size={22} color={colors.cyanDeep} style={{ marginTop: 2 }} />
      <View style={{ flex: 1 }}>
        <Text style={styles.infoLabel}>{label}</Text>
        <Text style={[styles.infoValue, muted && { color: colors.inkMute }]}>{value.replace(/ · /g, '\n')}</Text>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.cream },
  content: { padding: space.xl, paddingBottom: space.xxxl },
  kicker: { fontFamily: fonts.bodyHeavy, fontSize: 13, letterSpacing: 1, textTransform: 'uppercase', color: colors.orangeDeep },
  title: { fontFamily: fonts.display, fontSize: 44, lineHeight: displayLineHeight(44), textTransform: 'uppercase', color: colors.ink },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    alignSelf: 'flex-start',
    backgroundColor: colors.cyan,
    borderRadius: radius.pill,
    paddingHorizontal: 10,
    paddingVertical: 4,
    marginTop: space.xs,
  },
  badgeText: { fontFamily: fonts.bodyHeavy, fontSize: 12, textTransform: 'uppercase', letterSpacing: 0.6, color: colors.ink },
  card: { backgroundColor: colors.paper, borderRadius: radius.lg, padding: space.lg, marginTop: space.xl },
  divider: { height: StyleSheet.hairlineWidth, backgroundColor: colors.line, marginVertical: space.md },
  infoRow: { flexDirection: 'row', gap: space.md },
  infoLabel: { fontFamily: fonts.bodyHeavy, fontSize: 12, letterSpacing: 0.8, textTransform: 'uppercase', color: colors.inkMute },
  infoValue: { fontFamily: fonts.bodySemi, fontSize: 17, lineHeight: 24, color: colors.ink, marginTop: 2 },
  actions: { gap: space.md, marginTop: space.xl },
  unavailable: { fontFamily: fonts.bodySemi, fontSize: 15, lineHeight: 21, color: colors.inkMute, textAlign: 'center' },
  missing: { alignItems: 'center', justifyContent: 'center', gap: space.lg, padding: space.xl },
  missingText: { fontFamily: fonts.bodyBold, fontSize: 17, color: colors.ink },
})
