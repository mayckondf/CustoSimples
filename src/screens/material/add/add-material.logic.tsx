import { useNavigation, useRoute } from '@react-navigation/native'
import { AddMaterialScreenRoute } from './add-material.types'
import { useForm } from 'react-hook-form'
import { MaterialSchema, MaterialSchemaType, MaterialSchemaTypeOutput } from './add-material.utils'
import { zodResolver } from '@hookform/resolvers/zod'
import { Material } from '@src/models/material'
import { useEffect, useState } from 'react'

export const useAddMaterialScreen = () => {
  const { goBack } = useNavigation()
  const { params: { materialID } = {} } = useRoute<AddMaterialScreenRoute>()
  const isEditingMaterial = !!materialID
  const [currentMaterial, setCurrentMaterial] = useState<Material>()
  const form = useForm<MaterialSchemaType, any, MaterialSchemaTypeOutput>({
    resolver: zodResolver(MaterialSchema),
    defaultValues: { unit: 'UN', name: '' },
  })

  const onSubmit = (fields: MaterialSchemaTypeOutput) => {
    if (currentMaterial) {
      currentMaterial.update(fields)
      return goBack()
    }
    Material.create(fields)
      .then(() => form.reset())
      .then(() => form.setFocus('name'))
      .catch(console.error)
  }

  useEffect(() => {
    if (materialID)
      Material.getMaterial(materialID).then(material => {
        if (!material) return
        form.setValue('name', material.name)
        form.setValue('price', material.price)
        form.setValue('quantity', material.quantity)
        form.setValue('unit', material.unit)
        setCurrentMaterial(material)
      })
  }, [form, materialID])

  return { form, onSubmit, isEditingMaterial }
}
