import Ionicons from '@expo/vector-icons/Ionicons'
import { Pressable, StyleSheet, Text, View } from 'react-native'
import type { Location } from '../data/locations'
import { colors, fonts, radius, space } from '../theme'
import { HoursList } from './HoursList'

interface Props {
  location: Location
  selected?: boolean
  onPress: () => void
  /** 'open' shows a chevron (goes to details); 'pick' shows a check mark. */
  mode?: 'open' | 'pick'
}

export function LocationRow({ location: l, selected, onPress, mode = 'open' }: Props) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected: !!selected }}
      accessibilityLabel={`${l.name}, ${l.street}, ${l.city}, ${l.state}${selected ? ', my location' : ''}`}
      accessibilityHint={mode === 'pick' ? 'Selects this location for ordering' : 'Shows hours, directions and phone'}
      style={({ pressed }) => [styles.card, selected && styles.cardSelected, pressed && styles.pressed]}
    >
      <View style={styles.body}>
        <View style={styles.nameRow}>
          <Text style={styles.name} maxFontSizeMultiplier={1.4}>
            {l.name}
          </Text>
          {selected ? (
            <View style={styles.badge}>
              <Text style={styles.badgeText} maxFontSizeMultiplier={1.2}>
                My location
              </Text>
            </View>
          ) : null}
        </View>
        <Text style={styles.addr} maxFontSizeMultiplier={1.4}>
          {l.street}
          {'\n'}
          {l.city}, {l.state} {l.zip}
        </Text>
        <View style={styles.hours}>
          <HoursList hours={l.hours} />
        </View>
      </View>
      <View style={styles.side}>
        {mode === 'pick' ? (
          <Ionicons
            name={selected ? 'checkmark-circle' : 'ellipse-outline'}
            size={26}
            color={selected ? colors.cyanDeep : colors.inkMute}
          />
        ) : (
          <Ionicons name="chevron-forward" size={20} color={colors.inkMute} />
        )}
      </View>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: colors.paper,
    borderRadius: radius.md,
    paddingVertical: space.lg,
    paddingLeft: space.lg,
    paddingRight: space.sm,
    borderWidth: 2,
    borderColor: colors.paper,
  },
  cardSelected: { borderColor: colors.cyan },
  pressed: { opacity: 0.8 },
  body: { flex: 1 },
  nameRow: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', columnGap: space.sm, rowGap: 4 },
  name: { fontFamily: fonts.bodyHeavy, fontSize: 18, lineHeight: 24, color: colors.ink },
  badge: {
    backgroundColor: colors.cyanTint,
    borderRadius: radius.pill,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  badgeText: {
    fontFamily: fonts.bodyHeavy,
    fontSize: 11,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
    color: colors.cyanInk,
  },
  addr: { fontFamily: fonts.body, fontSize: 15, lineHeight: 21, color: colors.inkSoft, marginTop: 4 },
  hours: {
    marginTop: space.sm,
    paddingTop: space.sm,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.line,
  },
  side: { width: 40, alignItems: 'center', justifyContent: 'center' },
})
