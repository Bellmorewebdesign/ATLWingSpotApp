import { router, Stack } from 'expo-router'
import { Pressable, StyleSheet, Text } from 'react-native'
import { LocationList } from '../../../components/LocationList'
import { useSelectedLocation } from '../../../lib/selectedLocation'
import { colors, fonts } from '../../../theme'

export default function ChooseLocationScreen() {
  const { location, select } = useSelectedLocation()
  return (
    <>
      <Stack.Screen
        options={{
          headerBackVisible: false,
          headerRight: () => (
            <Pressable onPress={() => router.back()} hitSlop={12} accessibilityRole="button" style={styles.close}>
              <Text style={styles.closeText}>Cancel</Text>
            </Pressable>
          ),
        }}
      />
      <LocationList
        mode="pick"
        showComingSoon={false}
        selectedId={location?.id}
        onPressLocation={(l) => {
          select(l.id)
          router.back()
        }}
      />
    </>
  )
}

const styles = StyleSheet.create({
  close: { minHeight: 44, justifyContent: 'center', paddingHorizontal: 4 },
  closeText: { fontFamily: fonts.bodyBold, fontSize: 16, color: colors.orangeDeep },
})
