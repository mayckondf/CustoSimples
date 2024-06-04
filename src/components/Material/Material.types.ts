import type { Material } from '@src/models/material'

export type MaterialProps = {
  material: Material
  onPressEdit: (material: Material) => void
  onPressDelete: (material: Material) => void
}
