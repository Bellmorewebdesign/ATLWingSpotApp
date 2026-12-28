import Ionicons from '@expo/vector-icons/Ionicons'
import type { ComponentProps } from 'react'
import { Pressable, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native'
import { colors, fonts, radius, TOUCH } from '../theme'

type Variant = 'primary' | 'secondary' | 'outline' | 'quiet'

interface Props {
  label: string
  onPress?: () => void
  variant?: Variant
  icon?: ComponentProps<typeof Ionicons>['name']
  /** Small line under the label, e.g. "Opens in Safari". */
  hint?: string
  disabled?: boolean
  size?: 'md' | 'lg'
  style?: StyleProp<ViewStyle>
  accessibilityHint?: string
}

const LOOK: Record<Variant, { bg: string; fg: string; border: string }> = {
  // Ink on orange, as on the website: white on this orange is too low-contrast.
  primary: { bg: colors.orange, fg: colors.ink, border: colors.orange },
  secondary: { bg: colors.cyan, fg: colors.ink, border: colors.cyan },
  outline: { bg: 'transparent', fg: colors.ink, border: colors.ink },
  quiet: { bg: colors.paper, fg: colors.ink, border: colors.line },
}

export function Button({ label, onPress, variant = 'primary', icon, hint, disabled, size = 'md', style, accessibilityHint }: Props) {
  const look = LOOK[variant]
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityHint={accessibilityHint ?? hint}
      accessibilityState={{ disabled: !!disabled }}
      style={({ pressed }) => [
        styles.base,
        size === 'lg' && styles.lg,
        { backgroundColor: look.bg, borderColor: look.border },
        pressed && !disabled && styles.pressed,
        disabled && styles.disabled,
        style,
      ]}
    >
      <View style={styles.row}>
        {icon ? <Ionicons name={icon} size={size === 'lg' ? 22 : 20} color={look.fg} /> : null}
        <Text
          style={[styles.label, size === 'lg' && styles.labelLg, { color: look.fg }]}
          numberOfLines={2}
          maxFontSizeMultiplier={1.3}
        >
          {label}
        </Text>
      </View>
      {hint ? (
        <Text style={[styles.hint, { color: look.fg }]} maxFontSizeMultiplier={1.3}>
          {hint}
        </Text>
      ) : null}
    </Pressable>
  )
}

const styles = StyleSheet.create({
  base: {
    minHeight: TOUCH,
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: radius.pill,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  lg: { minHeight: 58, paddingVertical: 14 },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  label: { fontFamily: fonts.bodyHeavy, fontSize: 16, lineHeight: 21, letterSpacing: 0.2, textAlign: 'center', flexShrink: 1 },
  labelLg: { fontSize: 18, lineHeight: 23 },
  hint: { fontFamily: fonts.bodySemi, fontSize: 12, lineHeight: 16, marginTop: 1, opacity: 0.75 },
  pressed: { opacity: 0.8 },
  disabled: { opacity: 0.45 },
})
