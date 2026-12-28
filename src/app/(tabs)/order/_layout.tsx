import { Stack } from 'expo-router'
import { stackScreenOptions } from '../../../theme/navigation'

export default function OrderStack() {
  return (
    <Stack screenOptions={stackScreenOptions}>
      <Stack.Screen name="index" options={{ title: 'Order' }} />
    </Stack>
  )
}
