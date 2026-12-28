import { useLocalSearchParams } from 'expo-router'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  Pressable,
  ScrollView,
  SectionList,
  StyleSheet,
  Text,
  View,
  type ListViewToken,
  type ScrollViewInstance,
} from 'react-native'
import { MenuItemRow } from '../../../components/MenuItemRow'
import { PRICE_NOTE } from '../../../data/brand'
import { MENU_CATEGORIES, MENU_ITEMS, type MenuCategoryId, type MenuItem } from '../../../data/menu'
import { colors, fonts, radius, space } from '../../../theme'

interface Section {
  id: MenuCategoryId
  title: string
  data: MenuItem[]
}

const SECTIONS: Section[] = MENU_CATEGORIES.map((c) => ({
  id: c.id,
  title: c.label,
  data: MENU_ITEMS.filter((i) => i.category === c.id),
})).filter((s) => s.data.length)

export default function MenuScreen() {
  const params = useLocalSearchParams<{ category?: string }>()
  const listRef = useRef<SectionList<MenuItem, Section>>(null)
  const chipsRef = useRef<ScrollViewInstance>(null)
  const chipX = useRef<Record<string, number>>({})
  const [active, setActive] = useState<MenuCategoryId>(SECTIONS[0].id)
  // While a chip-triggered scroll is running, don't let the list fight the chips.
  const jumping = useRef(false)

  const jumpTo = useCallback((id: MenuCategoryId, animated = true) => {
    const sectionIndex = SECTIONS.findIndex((s) => s.id === id)
    if (sectionIndex < 0) return
    setActive(id)
    jumping.current = true
    listRef.current?.scrollToLocation({ sectionIndex, itemIndex: 0, viewOffset: 64, animated })
    setTimeout(() => (jumping.current = false), 600)
  }, [])

  // Home's dish tiles link here with ?category=<id>
  useEffect(() => {
    const id = params.category as MenuCategoryId | undefined
    if (id && SECTIONS.some((s) => s.id === id)) {
      const t = setTimeout(() => jumpTo(id, false), 50)
      return () => clearTimeout(t)
    }
  }, [params.category, jumpTo])

  // Keep the active chip in view.
  useEffect(() => {
    const x = chipX.current[active]
    if (x != null) chipsRef.current?.scrollTo({ x: Math.max(0, x - space.xl), animated: true })
  }, [active])

  const onViewableItemsChanged = useRef(({ viewableItems }: { viewableItems: ListViewToken[] }) => {
    if (jumping.current) return
    const first = viewableItems.find((v) => v.section)
    const id = (first?.section as Section | undefined)?.id
    if (id) setActive(id)
  }).current

  const viewabilityConfig = useMemo(() => ({ itemVisiblePercentThreshold: 50 }), [])

  return (
    <View style={styles.screen}>
      <View style={styles.chipsBar}>
        <ScrollView
          ref={chipsRef}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chips}
          accessibilityRole="tablist"
        >
          {SECTIONS.map((s) => {
            const on = s.id === active
            return (
              <Pressable
                key={s.id}
                onLayout={(e) => (chipX.current[s.id] = e.nativeEvent.layout.x)}
                onPress={() => jumpTo(s.id)}
                accessibilityRole="tab"
                accessibilityState={{ selected: on }}
                accessibilityLabel={s.title}
                style={({ pressed }) => [styles.chip, on && styles.chipOn, pressed && { opacity: 0.8 }]}
              >
                <Text style={[styles.chipText, on && styles.chipTextOn]} maxFontSizeMultiplier={1.2}>
                  {s.title}
                </Text>
              </Pressable>
            )
          })}
        </ScrollView>
      </View>

      <SectionList
        ref={listRef}
        sections={SECTIONS}
        keyExtractor={(i) => i.id}
        stickySectionHeadersEnabled={false}
        contentContainerStyle={styles.content}
        ListHeaderComponent={
          <Text style={styles.note} maxFontSizeMultiplier={1.4}>
            {PRICE_NOTE} See prices when you order.
          </Text>
        }
        renderSectionHeader={({ section }) => (
          <Text style={styles.sectionTitle} accessibilityRole="header" maxFontSizeMultiplier={1.3}>
            {section.title}
          </Text>
        )}
        renderItem={({ item }) => <MenuItemRow item={item} />}
        ItemSeparatorComponent={() => <View style={{ height: space.md }} />}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={viewabilityConfig}
        onScrollToIndexFailed={() => {}}
        initialNumToRender={60}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.cream },
  chipsBar: { backgroundColor: colors.cream, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: colors.line },
  chips: { paddingHorizontal: space.lg, paddingVertical: space.sm, gap: space.sm },
  chip: {
    minHeight: 44,
    justifyContent: 'center',
    paddingHorizontal: space.lg,
    borderRadius: radius.pill,
    backgroundColor: colors.paper,
    borderWidth: 1.5,
    borderColor: colors.line,
  },
  chipOn: { backgroundColor: colors.ink, borderColor: colors.ink },
  chipText: { fontFamily: fonts.bodyBold, fontSize: 14, color: colors.ink },
  chipTextOn: { color: colors.cream },
  content: { paddingHorizontal: space.lg, paddingBottom: space.xxxl },
  note: { fontFamily: fonts.bodySemi, fontSize: 13, lineHeight: 18, color: colors.inkMute, marginTop: space.lg },
  sectionTitle: {
    fontFamily: fonts.display,
    fontSize: 26,
    lineHeight: 32,
    textTransform: 'uppercase',
    color: colors.ink,
    marginTop: space.xxl,
    marginBottom: space.md,
  },
})
