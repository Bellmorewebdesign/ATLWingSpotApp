import { Stack } from 'expo-router'
import { stackScreenOptions } from '../../../theme/navigation'

export default function HomeStack() {
  return (
    <Stack screenOptions={stackScreenOptions}>
      <Stack.Screen name="index" options={{ headerShown: false, title: 'Home' }} />
    </Stack>
  )
}
