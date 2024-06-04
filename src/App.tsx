import React, { useEffect, useState } from 'react'
import { Routes } from './routes'
import { ThemeProvider } from './styles'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import { AppProvider, RealmProvider } from '@realm/react'
import { initializeRealm } from './database'
import type { Realm } from 'realm'

export const App: React.FC = () => {
  const [realm, setRealm] = useState<Realm>()

  useEffect(() => {
    initializeRealm().then(setRealm)
  }, [])

  return (
    <SafeAreaProvider>
      <ThemeProvider>
        {realm && (
          <AppProvider id="custosimples-ockepxv">
            <RealmProvider realmRef={{ current: realm }}>
              <Routes />
            </RealmProvider>
          </AppProvider>
        )}
      </ThemeProvider>
    </SafeAreaProvider>
  )
}
