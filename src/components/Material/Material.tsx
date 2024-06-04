import { Text } from 'react-native'
import { S } from './Material.styles'
import { MaterialProps } from './Material.types'
import { formatMoney } from '@src/utils/currency'

export const MaterialCard: React.FC<MaterialProps> = ({ material, onPressDelete, onPressEdit }) => {
  return (
    <S.Container>
      <S.HorizontalContent>
        <S.InfoContainer>
          <S.Name>{material.name}</S.Name>
          <Text>
            {material.quantity} {material.unit.toUpperCase()} / {formatMoney(material.price)}
          </Text>
        </S.InfoContainer>
        <S.IconButton icon="pencil" onPress={() => onPressEdit(material)} />
        <S.IconButton icon="trash-can-outline" onPress={() => onPressDelete(material)} />
      </S.HorizontalContent>
    </S.Container>
  )
}
