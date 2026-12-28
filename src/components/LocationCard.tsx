import Ionicons from '@expo/vector-icons/Ionicons'
import { Pressable, StyleSheet, Text, View } from 'react-native'
import type { Location } from '../data/locations'
import { directionsUrl, openExternal, telUrl } from '../lib/links'
import { colors, fonts, radius, space } from '../theme'
import { Button } from './Button'
import { HoursList } from './HoursList'

interface Props {
  location: Location
  /** The guest's saved shop. */
  mine: boolean
  open: boolean
  /** e.g. "About 3 miles", after a town or ZIP search. */
  distance?: string
  onToggle: () => void
  /** Saves this shop as the guest's location. */
  onSave: () => void
}

/** One shop. Tapping it opens hours, Order Now, Directions and Call in place. */
export function LocationCard({ location: l, mine, open, distance, onToggle, onSave }: Props) {
  const tel = telUrl(l.phone)
  return (
    <View style={[styles.card, mine && styles.cardMine]}>
      <Pressable
        onPress={onToggle}
        style={({ pressed }) => [styles.head, pressed && { opacity: 0.7 }]}
        accessibilityRole="button"
        accessibilityState={{ expanded: open }}
        accessibilityLabel={[l.name, mine && 'my location', distance, l.street, l.city, l.state]
          .filter(Boolean)
          .join(', ')}
        accessibilityHint={open ? 'Closes this location' : 'Shows ordering, hours, directions and phone'}
      >
        <View style={{ flex: 1 }}>
          {mine ? (
            <Text style={styles.mine} maxFontSizeMultiplier={1.2}>
              My location
            </Text>
          ) : null}
          <Text style={styles.name} maxFontSizeMultiplier={1.3}>
            {l.name}
          </Text>
          <Text style={styles.addr} maxFontSizeMultiplier={1.4}>
            {l.street}
            {'\n'}
            {l.city}, {l.state} {l.zip}
          </Text>
          {distance ? (
            <Text style={styles.distance} maxFontSizeMultiplier={1.3}>
              {distance}
            </Text>
          ) : null}
        </View>
        <Ionicons name={open ? 'chevron-up' : 'chevron-down'} size={22} color={colors.inkMute} />
      </Pressable>

      {open ? (
        <View style={styles.body}>
          <View style={styles.hours}>
            <HoursList hours={l.hours} size="md" />
          </View>

          {l.order ? (
            <Button
              label="Order Now"
              icon="bag-handle"
              size="lg"
              onPress={() => {
                onSave()
                openExternal(l.order!.url, 'Snackpass')
              }}
              accessibilityHint={`Opens the ${l.name} menu on Snackpass in your browser`}
            />
          ) : (
            <View style={styles.note}>
              <Text style={styles.noteText} maxFontSizeMultiplier={1.4}>
                Online ordering is not available for this location.{tel ? ' Please call to place an order.' : ''}
              </Text>
            </View>
          )}
          {l.order?.scope === 'brand' ? (
            <View style={styles.note}>
              <Ionicons name="information-circle-outline" size={20} color={colors.cyanInk} />
              <Text style={styles.noteText} maxFontSizeMultiplier={1.4}>
                When Snackpass opens, select <Text style={styles.strong}>{l.name}</Text> ({l.street}) before you order.
              </Text>
            </View>
          ) : null}

          <View style={styles.row}>
            <Button
              label="Directions"
              icon="navigate-outline"
              variant="quiet"
              style={styles.half}
              onPress={() => openExternal(directionsUrl(l), 'Maps')}
            />
            {tel ? (
              <Button
                label="Call"
                icon="call-outline"
                variant="quiet"
                style={styles.half}
                onPress={() => openExternal(tel, 'Phone')}
                accessibilityHint={`Calls ${l.phone}`}
              />
            ) : null}
          </View>

          {!mine ? (
            <Pressable
              onPress={onSave}
              style={({ pressed }) => [styles.save, pressed && { opacity: 0.6 }]}
              accessibilityRole="button"
            >
              <Text style={styles.saveText} maxFontSizeMultiplier={1.3}>
                Set as My Location
              </Text>
            </Pressable>
          ) : null}
        </View>
      ) : null}
    </View>
  )
}

const styles = StyleSheet.create({
  card: { backgroundColor: colors.paper, borderRadius: radius.lg, borderWidth: 2, borderColor: colors.paper },
  cardMine: { borderColor: colors.cyan },
  head: { flexDirection: 'row', alignItems: 'center', gap: space.md, padding: space.lg },
  mine: {
    fontFamily: fonts.bodyHeavy,
    fontSize: 11,
    lineHeight: 16,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    color: colors.cyanInk,
  },
  name: { fontFamily: fonts.bodyHeavy, fontSize: 19, lineHeight: 25, color: colors.ink },
  addr: { fontFamily: fonts.body, fontSize: 15, lineHeight: 21, color: colors.inkSoft, marginTop: 2 },
  distance: { fontFamily: fonts.bodyHeavy, fontSize: 14, lineHeight: 20, color: colors.cyanInk, marginTop: 6 },
  body: { paddingHorizontal: space.lg, paddingBottom: space.lg, gap: space.md },
  hours: { paddingTop: space.md, borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.line },
  note: {
    flexDirection: 'row',
    gap: space.sm,
    backgroundColor: colors.cyanTint,
    borderRadius: radius.md,
    padding: space.md,
  },
  noteText: { flex: 1, fontFamily: fonts.body, fontSize: 14, lineHeight: 20, color: colors.ink },
  strong: { fontFamily: fonts.bodyHeavy },
  row: { flexDirection: 'row', gap: space.md },
  half: { flex: 1 },
  save: { minHeight: 44, alignItems: 'center', justifyContent: 'center' },
  saveText: { fontFamily: fonts.bodyHeavy, fontSize: 15, color: colors.orangeDeep },
})
