import { useRoute } from '@react-navigation/native'
import { AddMaterialScreenRoute } from './add-material.types'

export const useAddMaterialScreen = () => {
  const { params: {} = {} } = useRoute<AddMaterialScreenRoute>()

  return {}
}
