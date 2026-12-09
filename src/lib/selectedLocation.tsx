import AsyncStorage from '@react-native-async-storage/async-storage'
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { LOCATIONS, type Location } from '../data/locations'

const STORAGE_KEY = 'atlwingspot.selectedLocationId.v1'

interface SelectedLocationState {
  /** The guest's chosen shop, or null if none is chosen (or it has closed). */
  location: Location | null
  /** False until the saved choice has been read from storage. */
  ready: boolean
  select: (id: string) => void
  clear: () => void
}

const Ctx = createContext<SelectedLocationState | null>(null)

export function SelectedLocationProvider({ children }: { children: ReactNode }) {
  const [id, setId] = useState<string | null>(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    let alive = true
    AsyncStorage.getItem(STORAGE_KEY)
      .then((saved) => {
        if (!alive) return
        // A saved shop that is no longer in the list is dropped quietly.
        if (saved && LOCATIONS.some((l) => l.id === saved)) setId(saved)
        else if (saved) AsyncStorage.removeItem(STORAGE_KEY).catch(() => {})
      })
      .catch(() => {})
      .finally(() => alive && setReady(true))
    return () => {
      alive = false
    }
  }, [])

  const select = useCallback((next: string) => {
    setId(next)
    AsyncStorage.setItem(STORAGE_KEY, next).catch(() => {})
  }, [])

  const clear = useCallback(() => {
    setId(null)
    AsyncStorage.removeItem(STORAGE_KEY).catch(() => {})
  }, [])

  const value = useMemo<SelectedLocationState>(
    () => ({ location: LOCATIONS.find((l) => l.id === id) ?? null, ready, select, clear }),
    [id, ready, select, clear],
  )

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useSelectedLocation() {
  const v = useContext(Ctx)
  if (!v) throw new Error('useSelectedLocation must be used inside SelectedLocationProvider')
  return v
}
