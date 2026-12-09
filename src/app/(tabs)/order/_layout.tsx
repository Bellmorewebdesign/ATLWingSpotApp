import { Stack } from 'expo-router'
import { stackScreenOptions } from '../../../theme/navigation'

export const unstable_settings = { initialRouteName: 'index' }

export default function OrderStack() {
  return (
    <Stack screenOptions={stackScreenOptions}>
      <Stack.Screen name="index" options={{ title: 'Order' }} />
      <Stack.Screen name="choose" options={{ title: 'Choose a location', presentation: 'modal' }} />
    </Stack>
  )
}
