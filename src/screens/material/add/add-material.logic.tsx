import { useNavigation, useRoute } from '@react-navigation/native'
import { AddMaterialScreenRoute } from './add-material.types'
import { useForm } from 'react-hook-form'
import {
  MaterialCreationSchemaType,
  MaterialCreationSchemaTypeOutput,
  MaterialCreationSchema,
} from './add-material.utils'
import { zodResolver } from '@hookform/resolvers/zod'
import { Material } from '@src/models/material'
import { useEffect, useState } from 'react'

export const useAddMaterialScreen = () => {
  const { goBack } = useNavigation()
  const { params: { materialID } = {} } = useRoute<AddMaterialScreenRoute>()
  const isEditingMaterial = !!materialID
  const [currentMaterial, setCurrentMaterial] = useState<Material | null>()
  const form = useForm<MaterialCreationSchemaType, any, MaterialCreationSchemaTypeOutput>({
    resolver: zodResolver(MaterialCreationSchema),
    defaultValues: { unit: 'UN', name: '' },
    values: currentMaterial?.toJSON() as Material | undefined,
  })

  const onSubmit = (fields: MaterialCreationSchemaTypeOutput) => {
    if (currentMaterial) return currentMaterial.update(fields).then(goBack)
    Material.create(fields)
      .then(() => form.reset())
      .then(() => form.setFocus('name'))
      .catch(console.error)
  }

  useEffect(() => {
    if (materialID) Material.getMaterial(materialID).then(setCurrentMaterial)
  }, [form, materialID])

  return { form, onSubmit, isEditingMaterial }
}
