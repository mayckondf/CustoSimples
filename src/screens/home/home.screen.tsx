import { Button } from 'react-native-paper'
import { useHomeScreen } from './home.logic'
import { S } from './home.styles'

export const HomeScreen: React.FC = () => {
  const { goToMaterialMenu } = useHomeScreen()

  return (
    <S.Container>
      <Button onPress={goToMaterialMenu} mode="contained">
        Materiais
      </Button>
      <Button mode="contained">Produtos</Button>
    </S.Container>
  )
}
