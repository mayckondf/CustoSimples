import React from 'react'
import { Routes } from './routes'
import { ThemeProvider } from './styles'
import { SafeAreaProvider } from 'react-native-safe-area-context'

export const App: React.FC = () => {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <Routes />
      </ThemeProvider>
    </SafeAreaProvider>
  )
}
