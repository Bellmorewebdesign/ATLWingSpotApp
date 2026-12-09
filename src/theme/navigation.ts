import type { NativeStackNavigationOptions } from 'expo-router'
import { colors, fonts } from './index'

/** Shared native-stack header look: cream bar, Anton title, no hairline. */
export const stackScreenOptions: NativeStackNavigationOptions = {
  headerStyle: { backgroundColor: colors.cream },
  // iOS 26 makes headers transparent by default; keep content below the bar.
  headerTransparent: false,
  headerShadowVisible: false,
  headerTintColor: colors.ink,
  headerTitleStyle: { fontFamily: fonts.display, fontSize: 22, color: colors.ink },
  headerBackButtonDisplayMode: 'minimal',
  contentStyle: { backgroundColor: colors.cream },
}
