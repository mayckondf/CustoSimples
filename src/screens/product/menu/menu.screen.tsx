import { Button } from 'react-native-paper'
import { useMenuProductScreen } from './menu.logic'
import { S } from './menu.styles'

export const MenuProductScreen: React.FC = () => {
  const { goToAddProduct, goToListProducts } = useMenuProductScreen()

  return (
    <S.Container>
      <Button onPress={goToAddProduct} mode="contained">
        Adicionar Produto
      </Button>
      <Button onPress={goToListProducts} mode="contained">
        Listar Produtos
      </Button>
    </S.Container>
  )
}
