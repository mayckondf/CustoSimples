import { Button } from 'react-native-paper'
import { useHomeScreen } from './home.logic'
import { S } from './home.styles'

export const HomeScreen: React.FC = () => {
  const { goToMaterialMenu, goToProductMenu, goToConfig } = useHomeScreen()

  return (
    <S.Container>
      <Button onPress={goToMaterialMenu} mode="contained">
        Materiais
      </Button>
      <Button onPress={goToProductMenu} mode="contained">
        Produtos
      </Button>
      <Button onPress={goToConfig} mode="contained">
        Configurações
      </Button>
    </S.Container>
  )
}
