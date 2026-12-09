import { Alert, Linking, Platform } from 'react-native'
import type { Location } from '../data/locations'
import { STATES } from '../data/locations'

export const stateName = (code: string) => STATES.find((s) => s.id === code)?.label ?? code

export const fullAddress = (l: Location) => `${l.street}, ${l.city}, ${l.state} ${l.zip}`

/** Digits only, for tel: links. Null when there is no phone. */
export function telUrl(phone: string | null): string | null {
  if (!phone) return null
  const digits = phone.replace(/\D/g, '')
  return digits.length >= 10 ? `tel:${digits}` : null
}

/**
 * Directions to the shop's street address. Apple Maps on iOS, Google Maps
 * elsewhere. Address-based, like the website's own map links.
 */
export function directionsUrl(l: Location): string {
  const q = encodeURIComponent(`ATL Wing Spot, ${fullAddress(l)}`)
  if (Platform.OS === 'ios') return `https://maps.apple.com/?daddr=${q}`
  return `https://www.google.com/maps/dir/?api=1&destination=${q}`
}

/** Opens a URL outside the app (Safari, Maps, Phone) and reports failures. */
export async function openExternal(url: string, what: string) {
  try {
    await Linking.openURL(url)
  } catch {
    Alert.alert(`Couldn't open ${what}`, 'Please try again in a moment.')
  }
}
