import type { Material } from '@src/models/material'

export type MaterialProps = {
  selection?: boolean
  material: Material
  onSelect: (material: Material) => void
  onPressEdit: (material: Material) => void
  onPressDelete: (material: Material) => void
}
