import { useNavigation, useRoute } from '@react-navigation/native'
import { MenuMaterialScreenRoute } from './menu-material.types'

export const useMenuMaterialScreen = () => {
  const { params: {} = {} } = useRoute<MenuMaterialScreenRoute>()
  const { navigate } = useNavigation()

  const goToAddMaterial = () => {
    navigate('material-add')
  }

  const goToListMaterials = () => {
    navigate('material-list')
  }

  return { goToAddMaterial, goToListMaterials }
}
