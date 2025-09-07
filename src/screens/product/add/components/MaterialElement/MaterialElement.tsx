import { Text } from 'react-native'
import { S } from './MaterialElement.styles'
import { MaterialElementProps } from './MaterialElement.types'
import { formatMoney } from '@src/utils/currency'
import { NumberInput } from '@src/components/inputs'
import { useFormContext, useWatch } from 'react-hook-form'
import { TextInput } from 'react-native-paper'
import { useEffect } from 'react'

export const MaterialElement: React.FC<MaterialElementProps> = ({
  material,
  handleDeleteMaterial,
  name,
}) => {
  const { setValue, control } = useFormContext()
  const weight = useWatch({ control, name: 'weight' })
  const quantity = useWatch({ control, name: `${name}.quantity` })
  const price = useWatch({ control, name: `${name}.price` })
  const typeOfWeight = useWatch({ control, name: 'typeOfWeight' })

  const volume = typeOfWeight === 'water' ? 0.855 : 1

  const handleOnPressMinus = () => {
    setValue(`${name}.quantity`, (quantity || 1) - 1)
  }

  const handleOnPressPlus = () => {
    setValue(`${name}.quantity`, quantity + 1)
  }

  useEffect(() => {
    let newPrice = 0
    switch (material.unit) {
      case 'un':
        newPrice = (material.price / material.quantity) * quantity
        break
      case 'g':
        newPrice = ((material.price / material.quantity) * (weight * volume * quantity)) / 100
        break
      case 'kg':
        newPrice =
          ((material.price / material.quantity) * (weight * volume * quantity)) / 100 / 1000
        break
    }

    setValue(`${name}.price`, newPrice)
  }, [material.price, material.quantity, material.unit, name, quantity, setValue, weight, volume])

  return (
    <S.Container>
      <S.HorizontalContainer>
        <S.Image source={{ uri: material.imageBase64 }} />
        <S.Flex>
          <Text>{material.name}</Text>
          {material.unit === 'un' && (
            <S.ActionContainer>
              <S.ButtonIcon mode="contained" icon="minus" onPress={handleOnPressMinus} size={18} />
              <Text>{quantity}</Text>
              <S.ButtonIcon mode="contained" icon="plus" onPress={handleOnPressPlus} size={18} />
            </S.ActionContainer>
          )}
          {material.unit === 'g' && (
            <S.ActionContainer>
              <NumberInput name={`${name}.quantity`} right={<TextInput.Affix text="%" />} />
              <Text>{`${((weight * volume * quantity) / 100).toFixed(2)}${material.unit}`}</Text>
            </S.ActionContainer>
          )}
          {material.unit === 'kg' && (
            <S.ActionContainer>
              <NumberInput name={`${name}.quantity`} right={<TextInput.Affix text="%" />} />
              <Text>{`${((weight * volume * quantity) / 100).toFixed(2)}g`}</Text>
            </S.ActionContainer>
          )}
          <Text>{formatMoney(price)}</Text>
        </S.Flex>
        <S.ButtonIcon icon="trash-can-outline" onPress={handleDeleteMaterial} />
      </S.HorizontalContainer>
    </S.Container>
  )
}
