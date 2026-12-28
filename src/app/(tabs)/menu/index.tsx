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

const ORDER = new Map(SECTIONS.flatMap((s) => s.data).map((item, i) => [item.id, i]))
const PHOTO_MARGIN = 4

export default function MenuScreen() {
  const params = useLocalSearchParams<{ category?: string; at?: string }>()
  const listRef = useRef<SectionList<MenuItem, Section>>(null)
  const chipsRef = useRef<ScrollViewInstance>(null)
  const chipX = useRef<Record<string, number>>({})
  const [active, setActive] = useState<MenuCategoryId>(SECTIONS[0].id)
  // Range of rows whose photos are loaded; all 43 at once is a lot of memory.
  const [near, setNear] = useState<[number, number]>([0, PHOTO_MARGIN])
  // After a jump the chosen chip stays lit until the guest drags the list. Short
  // sections near the end can't reach the top, so scroll position alone would
  // light the wrong chip.
  const jumping = useRef(false)

  const jumpTo = useCallback((id: MenuCategoryId, animated = true) => {
    const sectionIndex = SECTIONS.findIndex((s) => s.id === id)
    if (sectionIndex < 0) return
    setActive(id)
    jumping.current = true
    listRef.current?.scrollToLocation({ sectionIndex, itemIndex: 0, animated })
  }, [])

  // Home's dish tiles link here with ?category=<id>
  useEffect(() => {
    const id = params.category as MenuCategoryId | undefined
    if (id && SECTIONS.some((s) => s.id === id)) {
      const t = setTimeout(() => jumpTo(id, false), 50)
      return () => clearTimeout(t)
    }
  }, [params.category, params.at, jumpTo])

  // Keep the active chip in view.
  useEffect(() => {
    const x = chipX.current[active]
    if (x != null) chipsRef.current?.scrollTo({ x: Math.max(0, x - space.xl), animated: true })
  }, [active])

  const onViewableItemsChanged = useRef(({ viewableItems }: { viewableItems: ListViewToken[] }) => {
    // Load photos for the rows on screen and a few either side.
    const rows = viewableItems.flatMap((v) =>
      v.item && 'image' in v.item ? [ORDER.get((v.item as MenuItem).id)!] : [],
    )
    if (rows.length) setNear([Math.min(...rows) - PHOTO_MARGIN, Math.max(...rows) + PHOTO_MARGIN])
    if (jumping.current) return
    const first = viewableItems.find((v) => v.section)
    const id = (first?.section as Section | undefined)?.id
    if (id) setActive(id)
  }).current

  const viewabilityConfig = useMemo(() => ({ itemVisiblePercentThreshold: 40, minimumViewTime: 60 }), [])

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
            {PRICE_NOTE}
          </Text>
        }
        renderSectionHeader={({ section }) => (
          <Text style={styles.sectionTitle} accessibilityRole="header" maxFontSizeMultiplier={1.3}>
            {section.title}
          </Text>
        )}
        extraData={near}
        renderItem={({ item }) => {
          const i = ORDER.get(item.id)!
          return <MenuItemRow item={item} showPhoto={i >= near[0] && i <= near[1]} />
        }}
        ItemSeparatorComponent={() => <View style={{ height: space.lg }} />}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={viewabilityConfig}
        onScrollToIndexFailed={() => {}}
        // Render every row up front so jumps to any section always land.
        initialNumToRender={MENU_ITEMS.length + SECTIONS.length * 2}
        onScrollBeginDrag={() => {
          jumping.current = false
        }}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.cream },
  chipsBar: {
    backgroundColor: colors.cream,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.line,
  },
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
