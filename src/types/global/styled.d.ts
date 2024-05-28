import { EdgeInsets } from 'react-native-safe-area-context'
import 'styled-components/native'

declare module 'styled-components/native' {
  export interface DefaultTheme {
    safeArea: EdgeInsets
  }
}
