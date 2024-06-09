import type { Product } from '@src/models/products'

export type ProductProps = {
  selection?: boolean
  product: Product
  onSelect: (product: Product) => void
  onPressEdit: (product: Product) => void
  onPressDelete: (product: Product) => void
}
