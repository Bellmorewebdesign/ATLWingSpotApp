import Ionicons from '@expo/vector-icons/Ionicons'
import { Tabs } from 'expo-router/tabs'
import type { ComponentProps } from 'react'
import type { ColorValue } from 'react-native'
import { colors, fonts } from '../../theme'

type IconName = ComponentProps<typeof Ionicons>['name']

const icon =
  (active: IconName, inactive: IconName) =>
  ({ focused, color, size }: { focused: boolean; color: ColorValue; size: number }) => (
    <Ionicons name={focused ? active : inactive} size={size} color={color as string} />
  )

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.orangeDeep,
        tabBarInactiveTintColor: colors.inkMute,
        tabBarLabelStyle: { fontFamily: fonts.bodyBold, fontSize: 11 },
        tabBarStyle: { backgroundColor: colors.paper, borderTopColor: colors.line },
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
