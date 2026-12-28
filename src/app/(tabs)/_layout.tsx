import Ionicons from '@expo/vector-icons/Ionicons'
import { Tabs } from 'expo-router/tabs'
import type { ComponentProps } from 'react'
import type { ColorValue } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { colors, fonts } from '../../theme'

type IconName = ComponentProps<typeof Ionicons>['name']

const icon =
  (active: IconName, inactive: IconName) =>
  ({ focused, color, size }: { focused: boolean; color: ColorValue; size: number }) => (
    <Ionicons name={focused ? active : inactive} size={size} color={color as string} />
  )

export default function TabsLayout() {
  const insets = useSafeAreaInsets()
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.orangeDeep,
        tabBarInactiveTintColor: colors.inkMute,
        tabBarLabelStyle: { fontFamily: fonts.bodyBold, fontSize: 11, lineHeight: 14 },
        tabBarAllowFontScaling: false,
        // A little taller than the iOS default so labels never clip.
        tabBarStyle: {
          backgroundColor: colors.paper,
          borderTopColor: colors.line,
          height: 58 + insets.bottom,
          paddingTop: 4,
        },
      }}
    >
      <Tabs.Screen name="(home)" options={{ title: 'Home', tabBarIcon: icon('home', 'home-outline') }} />
      <Tabs.Screen name="menu" options={{ title: 'Menu', tabBarIcon: icon('fast-food', 'fast-food-outline') }} />
      <Tabs.Screen
        name="locations"
        options={{ title: 'Locations', tabBarIcon: icon('location', 'location-outline') }}
      />
      <Tabs.Screen name="order" options={{ title: 'Order', tabBarIcon: icon('bag-handle', 'bag-handle-outline') }} />
    </Tabs>
  )
}
