import { Button } from 'react-native-paper'
import { useMenuMaterialScreen } from './menu-material.logic'
import { S } from './menu-material.styles'

export const MenuMaterialScreen: React.FC = () => {
  const { goToAddMaterial, goToListMaterials } = useMenuMaterialScreen()

  return (
    <S.Container>
      <Button onPress={goToAddMaterial} mode="contained">
        Adicionar Material
      </Button>
      <Button onPress={goToListMaterials} mode="contained">
        Listar Materiais
      </Button>
    </S.Container>
  )
}
