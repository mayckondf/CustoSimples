import { Text, View } from 'react-native'
import { S } from './Material.styles'
import { MaterialProps } from './Material.types'
import { formatMoney } from '@src/utils/currency'
import { NO_IMAGE } from '@src/constants'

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
        <S.Image source={{ uri: material.imageBase64 || NO_IMAGE }} />
        <S.InfoContainer>
          <S.Name>{material.name}</S.Name>
          <Text>
            {material.quantity} {material.unit.toUpperCase()} / {formatMoney(material.price)}
          </Text>
        </S.InfoContainer>
        {!selection && (
          <View>
            <S.IconButton icon="pencil" onPress={() => onPressEdit(material)} />
            <S.IconButton icon="trash-can-outline" onPress={() => onPressDelete(material)} />
          </View>
        )}
      </S.HorizontalContent>
    </S.Container>
  )
}
