import { Platform } from 'react-native'
import { PaperProvider } from 'react-native-paper'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { ThemeProvider as StyledComponentsThemeProvider } from 'styled-components/native'

export const ThemeProvider: FC = ({ children }) => {
  const edgeInsets = useSafeAreaInsets()

  const theme = {
    safeArea: {
      ...edgeInsets,
      top: Platform.select({ android: edgeInsets.top + 8, ios: edgeInsets.top }) || 8,
      bottom: edgeInsets.bottom || 16,
    },
  }

  return (
    <PaperProvider theme={{ roundness: 1 }}>
      <StyledComponentsThemeProvider theme={theme}>{children}</StyledComponentsThemeProvider>
    </PaperProvider>
  )
}
