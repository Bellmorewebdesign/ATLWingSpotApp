import { StyleSheet, Text, View } from 'react-native'
import { hoursRows } from '../lib/hours'
import { colors, fonts } from '../theme'

interface Props {
  hours: string | null
  size?: 'sm' | 'md'
}

/** Opening hours as aligned rows. Shows "Hours not listed" when there are none. */
export function HoursList({ hours, size = 'sm' }: Props) {
  const rows = hoursRows(hours)
  const big = size === 'md'
  if (!rows.length) {
    return <Text style={[styles.time, big && styles.timeMd, styles.muted]}>Hours not listed</Text>
  }
  return (
    <View style={styles.list}>
      {rows.map((r) => (
        <View key={r.days + r.time} style={styles.row}>
          {r.days ? <Text style={[styles.days, big && styles.daysMd]}>{r.days}</Text> : null}
          <Text style={[styles.time, big && styles.timeMd]}>{r.time}</Text>
        </View>
      ))}
    </View>
  )
}

const styles = StyleSheet.create({
  list: { gap: 2 },
  row: { flexDirection: 'row', alignItems: 'baseline' },
  days: { width: 82, fontFamily: fonts.bodyBold, fontSize: 13, lineHeight: 19, color: colors.ink },
  daysMd: { width: 88, fontSize: 15, lineHeight: 23 },
  time: { flex: 1, fontFamily: fonts.body, fontSize: 13, lineHeight: 19, color: colors.inkSoft },
  timeMd: { fontSize: 15, lineHeight: 23 },
  muted: { color: colors.inkMute },
})
