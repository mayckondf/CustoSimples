import { Button } from 'react-native-paper'
import { useAddMaterialScreen } from './add-material.logic'
import { S } from './add-material.styles'

export const AddMaterialScreen: React.FC = () => {
  const {} = useAddMaterialScreen()

  return (
    <S.Container>
      <Button mode="contained">Bum</Button>
    </S.Container>
  )
}
