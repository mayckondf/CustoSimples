import { Text } from 'react-native'
import { S } from './Product.styles'
import { ProductProps } from './Product.types'
import { formatMoney } from '@src/utils/currency'
import { useMemo } from 'react'
import { getMaterialCost } from '@src/utils/price'
import { getConfigStore } from '@screens/config/config.logic'
import { getPercentage } from '@src/utils/number'
import { MaterialQuantity } from '@src/models/products'

export const ProductCard: React.FC<ProductProps> = ({
  product,
  selection,
  onSelect,
  onPressEdit,
  onPressDelete,
}) => {
  const price = useMemo(() => {
    const { deliveryRate, laborRate } = getConfigStore()
    const cost = product.materialQuantities.reduce((acc, productQtd) => {
      return (
        acc +
        getMaterialCost(
          productQtd.material,
          productQtd.quantity,
          product.weight,
          product.typeOfWeight
        )
      )
    }, 0)

    const deliveryCost = getPercentage(deliveryRate, cost)
    const laborCost = getPercentage(laborRate, cost + deliveryCost)

    const sell = cost + deliveryCost + laborCost
    return sell
  }, [product])

  const getQuantity = ({ material, quantity }: MaterialQuantity, weight: number) => {
    if (material.unit === 'kg') return `${getPercentage(quantity, weight)}g (${quantity}%)`
    if (material.unit === 'g') return `${getPercentage(quantity, weight)}g (${quantity}%)`
    return `${quantity}`
  }

  return (
    <S.Container disabled={!selection} onPress={() => onSelect(product)}>
      {!!product.imageBase64 && <S.Image source={{ uri: product.imageBase64 }} />}
      <S.HorizontalContent>
        <S.InfoContainer>
          <S.Name>{product.name}</S.Name>
          <S.weight>Peso da vela: {product.weight}g (sem o recipiente)</S.weight>
          <S.Materials>
            {product.materialQuantities.map(
              materialQtd =>
                `• ${getQuantity(materialQtd, product.weight)} ${materialQtd.material.name}\n`
            )}
          </S.Materials>
          <Text>Preço de venda: {formatMoney(price)}</Text>
        </S.InfoContainer>
        {!selection && (
          <>
            <S.IconButton icon="pencil" onPress={() => onPressEdit(product)} />
            <S.IconButton icon="trash-can-outline" onPress={() => onPressDelete(product)} />
          </>
        )}
      </S.HorizontalContent>
    </S.Container>
  )
}
