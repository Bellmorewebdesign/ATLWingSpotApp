import Ionicons from '@expo/vector-icons/Ionicons'
import { Image } from 'expo-image'
import { memo, useState } from 'react'
import { Pressable, StyleSheet, Text, View } from 'react-native'
import { LOGO } from '../data/brand'
import type { MenuItem } from '../data/menu'
import { colors, fonts, radius, space } from '../theme'

interface Props {
  item: MenuItem
  /** False while the card is far off screen; the frame keeps its size. */
  showPhoto: boolean
}

/** A dish: big photo, name and one line. Tapping shows the full description. */
function MenuItemRowBase({ item, showPhoto }: Props) {
  const [open, setOpen] = useState(false)
  const more = !!item.short
  const text = open || !item.short ? item.description : item.short

  return (
    <Pressable
      onPress={() => setOpen((o) => !o)}
      disabled={!more}
      style={({ pressed }) => [styles.card, pressed && { opacity: 0.9 }]}
      accessibilityRole={more ? 'button' : undefined}
      accessibilityState={more ? { expanded: open } : undefined}
      accessibilityLabel={`${item.name}. ${text}`}
      accessibilityHint={more ? (open ? 'Hides the full description' : 'Shows the full description') : undefined}
    >
      {item.image ? (
        <View style={styles.photo}>
          {showPhoto ? (
            <Image
              source={item.image}
              style={StyleSheet.absoluteFill}
              // The shake is a tall photo on white, so show all of it.
              contentFit={item.id === 'milkshake' ? 'contain' : 'cover'}
              transition={150}
            />
          ) : null}
        </View>
      ) : (
        // The website has no correct photo of this dish yet; never show a lookalike.
        <View style={[styles.photo, styles.noPhoto]}>
          <Image source={LOGO} style={styles.noPhotoLogo} contentFit="contain" />
        </View>
      )}
      <View style={styles.text}>
        <View style={styles.nameRow}>
          <Text style={styles.name} maxFontSizeMultiplier={1.4}>
            {item.name}
          </Text>
          {more ? <Ionicons name={open ? 'chevron-up' : 'chevron-down'} size={20} color={colors.inkMute} /> : null}
        </View>
        <Text style={styles.desc} maxFontSizeMultiplier={1.4}>
          {text}
        </Text>
      </View>
    </Pressable>
  )
}

export const MenuItemRow = memo(MenuItemRowBase)

const styles = StyleSheet.create({
  card: { backgroundColor: colors.paper, borderRadius: radius.lg, overflow: 'hidden' },
  photo: { width: '100%', aspectRatio: 1.35, backgroundColor: colors.paper },
  noPhoto: { aspectRatio: 2.6, backgroundColor: colors.creamWarm, alignItems: 'center', justifyContent: 'center' },
  noPhotoLogo: { width: 150, height: 66, opacity: 0.55 },
  text: { paddingHorizontal: space.lg, paddingTop: space.md, paddingBottom: space.lg, gap: 2 },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: space.sm },
  name: { flex: 1, fontFamily: fonts.bodyHeavy, fontSize: 19, lineHeight: 25, color: colors.ink },
  desc: { fontFamily: fonts.body, fontSize: 15, lineHeight: 21, color: colors.inkSoft },
})
