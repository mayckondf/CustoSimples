import { Material } from '@src/models/material'

export const getMaterialCost = (
  material: Material,
  quantity: number,
  weight: number,
  typeOfWeight?: string
) => {
  let price = 0
  const volume = typeOfWeight === 'water' ? 0.855 : 1

  switch (material.unit) {
    case 'un':
      price = (material.price / material.quantity) * quantity
      break
    case 'g':
      price = ((material.price / material.quantity) * (weight * volume * quantity)) / 100
      break
    case 'kg':
      price = ((material.price / material.quantity) * (weight * volume * quantity)) / 100 / 1000
      break
  }
  return price
}
