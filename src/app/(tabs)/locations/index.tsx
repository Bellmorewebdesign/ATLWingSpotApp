import { router } from 'expo-router'
import { LocationList } from '../../../components/LocationList'
import { useSelectedLocation } from '../../../lib/selectedLocation'

export default function LocationsScreen() {
  const { location } = useSelectedLocation()
  return (
    <LocationList
      selectedId={location?.id}
      onPressLocation={(l) => router.push({ pathname: '/locations/[id]', params: { id: l.id } })}
    />
  )
}
