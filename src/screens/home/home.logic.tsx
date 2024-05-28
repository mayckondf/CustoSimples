import { useNavigation, useRoute } from '@react-navigation/native'
import { HomeScreenRoute } from './home.types'

export const useHomeScreen = () => {
  const { params: {} = {} } = useRoute<HomeScreenRoute>()
  const { navigate } = useNavigation()

  const goToMaterialMenu = () => {
    navigate('material-menu')
  }

  return { goToMaterialMenu }
}
