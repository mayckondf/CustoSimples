import { Text } from 'react-native'
import { S } from './Material.styles'
import { MaterialProps } from './Material.types'
import { formatMoney } from '@src/utils/currency'

export const MaterialCard: React.FC<MaterialProps> = ({
  material,
  selection,
  onSelect,
  onPressEdit,
  onPressDelete,
}) => {
  return (
    <S.Container disabled={!selection} onPress={() => onSelect(material)}>
      <S.HorizontalContent>
        <S.InfoContainer>
          <S.Name>{material.name}</S.Name>
          <Text>
            {material.quantity} {material.unit.toUpperCase()} / {formatMoney(material.price)}
          </Text>
        </S.InfoContainer>
        {!selection && (
          <>
            <S.IconButton icon="pencil" onPress={() => onPressEdit(material)} />
            <S.IconButton icon="trash-can-outline" onPress={() => onPressDelete(material)} />
          </>
        )}
      </S.HorizontalContent>
    </S.Container>
  )
}
