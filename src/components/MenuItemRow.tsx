import { Image } from 'expo-image'
import { memo } from 'react'
import { StyleSheet, Text, View } from 'react-native'
import { LOGO } from '../data/brand'
import type { MenuItem } from '../data/menu'
import { colors, fonts, radius, space } from '../theme'

function MenuItemRowBase({ item }: { item: MenuItem }) {
  return (
    <View style={styles.row} accessible accessibilityLabel={`${item.name}. ${item.description}`}>
      {item.image ? (
        <Image source={item.image} style={styles.img} contentFit="cover" transition={150} recyclingKey={item.id} />
      ) : (
        // The website has no correct photo of this dish yet; never show a lookalike.
        <View style={[styles.img, styles.noPhoto]}>
          <Image source={LOGO} style={styles.noPhotoLogo} contentFit="contain" />
          <Text style={styles.noPhotoText}>Photo coming soon</Text>
        </View>
      )}
      <View style={styles.text}>
        <Text style={styles.name} maxFontSizeMultiplier={1.4}>
          {item.name}
        </Text>
        <Text style={styles.desc} maxFontSizeMultiplier={1.4}>
          {item.description}
        </Text>
      </View>
    </View>
  )
}

export const MenuItemRow = memo(MenuItemRowBase)

const IMG = 96

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: space.lg,
    backgroundColor: colors.paper,
    borderRadius: radius.md,
    padding: space.md,
  },
  img: { width: IMG, height: IMG, borderRadius: radius.sm, backgroundColor: colors.paper },
  noPhoto: { backgroundColor: colors.creamWarm, alignItems: 'center', justifyContent: 'center', gap: 4 },
  noPhotoLogo: { width: 72, height: 32, opacity: 0.55 },
  noPhotoText: { fontFamily: fonts.bodySemi, fontSize: 10, color: colors.inkMute },
  text: { flex: 1, gap: 4, paddingVertical: 2 },
  name: { fontFamily: fonts.bodyHeavy, fontSize: 17, lineHeight: 22, color: colors.ink },
  desc: { fontFamily: fonts.body, fontSize: 14, lineHeight: 20, color: colors.inkSoft },
})
