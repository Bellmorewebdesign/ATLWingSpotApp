import { Stack } from 'expo-router'
import { stackScreenOptions } from '../../../theme/navigation'

export const unstable_settings = { initialRouteName: 'index' }

export default function LocationsStack() {
  return (
    <Stack screenOptions={stackScreenOptions}>
      <Stack.Screen name="index" options={{ title: 'Locations' }} />
      <Stack.Screen name="[id]" options={{ title: '' }} />
    </Stack>
  )
}
