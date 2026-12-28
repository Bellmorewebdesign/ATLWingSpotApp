import Ionicons from '@expo/vector-icons/Ionicons'
import { router, Stack, useLocalSearchParams } from 'expo-router'
import type { ComponentProps, ReactNode } from 'react'
import { ScrollView, StyleSheet, Text, View } from 'react-native'
import { Button } from '../../../components/Button'
import { HoursList } from '../../../components/HoursList'
import { LOCATIONS } from '../../../data/locations'
import { directionsUrl, openExternal, stateName, telUrl } from '../../../lib/links'
import { useSelectedLocation } from '../../../lib/selectedLocation'
import { colors, fonts, radius, space } from '../../../theme'

export default function LocationDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>()
  const loc = LOCATIONS.find((l) => l.id === id)
  const { location: selected, select } = useSelectedLocation()

  if (!loc) {
    return (
      <View style={[styles.screen, styles.missing]}>
        <Stack.Screen options={{ title: 'Location' }} />
        <Text style={styles.missingText}>This location could not be found.</Text>
        <Button label="All Locations" variant="outline" onPress={() => router.back()} />
      </View>
    )
  }

  const isMine = selected?.id === loc.id
  const tel = telUrl(loc.phone)

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      {/* The large title below names the shop, so the bar stays plain. */}
      <Stack.Screen options={{ title: '' }} />

      <Text style={styles.kicker} maxFontSizeMultiplier={1.3}>
        {stateName(loc.state)}
      </Text>
      <Text style={styles.title} accessibilityRole="header" maxFontSizeMultiplier={1.2}>
        {loc.name}
      </Text>
      {isMine ? (
        <View style={styles.badge}>
          <Ionicons name="checkmark-circle" size={15} color={colors.cyanInk} />
          <Text style={styles.badgeText} maxFontSizeMultiplier={1.2}>
            My location
          </Text>
        </View>
      ) : null}

      <View style={styles.card}>
        <InfoRow icon="location-outline" label="Address">
          <Text style={styles.infoValue} maxFontSizeMultiplier={1.4}>
            {loc.street}
            {'\n'}
            {loc.city}, {loc.state} {loc.zip}
          </Text>
        </InfoRow>
        <View style={styles.divider} />
        <InfoRow icon="time-outline" label="Hours">
          <HoursList hours={loc.hours} size="md" />
        </InfoRow>
        {loc.phone ? (
          <>
            <View style={styles.divider} />
            <InfoRow icon="call-outline" label="Phone">
              <Text style={styles.infoValue} maxFontSizeMultiplier={1.4}>
                {loc.phone}
              </Text>
            </InfoRow>
          </>
        ) : null}
      </View>

      <View style={styles.actions}>
        {loc.order ? (
          <Button
            label="Order From Here"
            icon="bag-handle"
            size="lg"
            onPress={() => {
              select(loc.id)
              router.navigate('/order')
            }}
          />
        ) : (
          <View style={styles.unavailable}>
            <Text style={styles.unavailableText}>Online ordering is not available for this location.</Text>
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
        {!isMine ? (
          <Button label="Set as My Location" icon="star-outline" variant="outline" onPress={() => select(loc.id)} />
        ) : null}
      </View>
    </ScrollView>
  )
}

function InfoRow({
  icon,
  label,
  children,
}: {
  icon: ComponentProps<typeof Ionicons>['name']
  label: string
  children: ReactNode
}) {
  return (
    <View style={styles.infoRow}>
      <Ionicons name={icon} size={20} color={colors.cyanDeep} style={styles.infoIcon} />
      <View style={{ flex: 1 }}>
        <Text style={styles.infoLabel} maxFontSizeMultiplier={1.2}>
          {label}
        </Text>
        {children}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.cream },
  content: { paddingHorizontal: space.lg, paddingTop: space.xs, paddingBottom: space.xxxl },
  kicker: { fontFamily: fonts.bodyHeavy, fontSize: 12, lineHeight: 16, letterSpacing: 1, textTransform: 'uppercase', color: colors.orangeDeep },
  title: { fontFamily: fonts.display, fontSize: 40, lineHeight: 50, textTransform: 'uppercase', color: colors.ink },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    alignSelf: 'flex-start',
    backgroundColor: colors.cyanTint,
    borderRadius: radius.pill,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  badgeText: { fontFamily: fonts.bodyHeavy, fontSize: 11, letterSpacing: 0.5, textTransform: 'uppercase', color: colors.cyanInk },
  card: { backgroundColor: colors.paper, borderRadius: radius.lg, padding: space.lg, marginTop: space.lg },
  divider: { height: StyleSheet.hairlineWidth, backgroundColor: colors.line, marginVertical: space.md, marginLeft: 32 },
  infoRow: { flexDirection: 'row', gap: space.md },
  infoIcon: { width: 20, marginTop: 1 },
  infoLabel: { fontFamily: fonts.bodyHeavy, fontSize: 11, lineHeight: 16, letterSpacing: 0.8, textTransform: 'uppercase', color: colors.inkMute, marginBottom: 2 },
  infoValue: { fontFamily: fonts.bodySemi, fontSize: 16, lineHeight: 24, color: colors.ink },
  actions: { gap: space.md, marginTop: space.xl },
  row: { flexDirection: 'row', gap: space.md },
  half: { flex: 1 },
  unavailable: { backgroundColor: colors.creamDeep, borderRadius: radius.md, padding: space.lg },
  unavailableText: { fontFamily: fonts.bodySemi, fontSize: 15, lineHeight: 21, color: colors.inkSoft, textAlign: 'center' },
  missing: { alignItems: 'center', justifyContent: 'center', gap: space.lg, padding: space.xl },
  missingText: { fontFamily: fonts.bodyBold, fontSize: 17, color: colors.ink },
})
