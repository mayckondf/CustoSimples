import { Material } from '@src/models/material'

export type MaterialElementProps = {
  material: Material
  handleDeleteMaterial: () => void
  name: string
}
