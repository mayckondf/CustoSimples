import { useNavigation, useRoute } from '@react-navigation/native'

import { MenuProductRouteParams } from './menu.types'

export const useMenuProductScreen = () => {
  const {} = useRoute<MenuProductRouteParams>()
  const { navigate } = useNavigation()

  const goToAddProduct = () => {
    navigate('product-add')
  }

  const goToListProducts = () => {
    navigate('product-list')
  }

  return { goToAddProduct, goToListProducts }
}
