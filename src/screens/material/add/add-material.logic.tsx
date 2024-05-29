import { useRoute } from '@react-navigation/native'
import { AddMaterialScreenRoute } from './add-material.types'
import { useForm } from 'react-hook-form'
import { MaterialSchema, MaterialSchemaType, MaterialSchemaTypeOutput } from './add-material.utils'
import { zodResolver } from '@hookform/resolvers/zod'

export const useAddMaterialScreen = () => {
  const { params: {} = {} } = useRoute<AddMaterialScreenRoute>()

  const form = useForm<MaterialSchemaType, any, MaterialSchemaTypeOutput>({
    resolver: zodResolver(MaterialSchema),
    defaultValues: { quantity: 1, unit: 'UN' },
  })

  const onSubmit = (fields: MaterialSchemaTypeOutput) => {
    console.log(fields)
  }

  return { form, onSubmit }
}
