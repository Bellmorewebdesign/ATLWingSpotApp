import Ionicons from '@expo/vector-icons/Ionicons'
import { Pressable, StyleSheet, Text, View } from 'react-native'
import type { Location } from '../data/locations'
import { formatMiles } from '../lib/places'
import { colors, fonts, radius, space } from '../theme'

interface Props {
  location: Location
  selected?: boolean
  /** Straight-line distance from what the guest searched for, when they searched for a place. */
  miles?: number
  onPress: () => void
  /** 'open' shows a chevron (goes to details); 'pick' shows a radio mark. */
  mode?: 'open' | 'pick'
}

export function LocationRow({ location: l, selected, miles, onPress, mode = 'open' }: Props) {
  const distance = miles === undefined ? null : formatMiles(miles)
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected: !!selected }}
      accessibilityLabel={`${l.name}. ${l.street}, ${l.city}, ${l.state}.${distance ? ` ${distance.replace('mi', 'miles')} away.` : ''}${selected ? ' Your location.' : ''}`}
      accessibilityHint={mode === 'pick' ? 'Chooses this location for ordering' : 'Shows details, directions and phone'}
      style={({ pressed }) => [styles.card, selected && styles.cardSelected, pressed && styles.pressed]}
    >
      <View style={styles.body}>
        <View style={styles.titleRow}>
          <Text style={styles.name}>{l.name}</Text>
          {distance ? (
            <View style={styles.distance}>
              <Ionicons name="navigate" size={11} color={colors.orangeDeep} />
              <Text style={styles.distanceText}>{distance}</Text>
            </View>
          ) : null}
          {selected ? (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>Your spot</Text>
            </View>
          ) : null}
        </View>
        <Text style={styles.addr}>{l.street}</Text>
        <Text style={styles.addr}>
          {l.city}, {l.state} {l.zip}
        </Text>
        <Text style={[styles.meta, !l.hours && styles.metaMuted]} numberOfLines={2}>
          {l.hours ?? 'Hours not listed'}
        </Text>
      </View>
      {mode === 'pick' ? (
        <Ionicons
          name={selected ? 'checkmark-circle' : 'ellipse-outline'}
          size={28}
          color={selected ? colors.cyanDeep : colors.inkMute}
        />
      ) : (
        <Ionicons name="chevron-forward" size={22} color={colors.inkMute} />
      )}
    </Pressable>
  )
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
    backgroundColor: colors.paper,
    borderRadius: radius.md,
    paddingVertical: space.lg,
    paddingHorizontal: space.lg,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  cardSelected: { borderColor: colors.cyan, backgroundColor: colors.cyanTint },
  pressed: { opacity: 0.85 },
  body: { flex: 1, gap: 2 },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: space.sm, flexWrap: 'wrap', marginBottom: 2 },
  name: { fontFamily: fonts.bodyHeavy, fontSize: 18, color: colors.ink },
  distance: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: colors.orangeTint,
    borderRadius: radius.pill,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  distanceText: { fontFamily: fonts.bodyHeavy, fontSize: 12, color: colors.ink },
  badge: { backgroundColor: colors.cyan, borderRadius: radius.pill, paddingHorizontal: 8, paddingVertical: 2 },
  badgeText: { fontFamily: fonts.bodyHeavy, fontSize: 11, color: colors.ink, textTransform: 'uppercase', letterSpacing: 0.6 },
  addr: { fontFamily: fonts.body, fontSize: 15, lineHeight: 21, color: colors.inkSoft },
  meta: { fontFamily: fonts.bodySemi, fontSize: 13, lineHeight: 18, color: colors.cyanInk, marginTop: 6 },
  metaMuted: { color: colors.inkMute },
})
