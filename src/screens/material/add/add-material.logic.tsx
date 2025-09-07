import { useEffect, useState } from 'react'
import { useNavigation, useRoute } from '@react-navigation/native'
import { openCamera } from 'react-native-image-crop-picker'
import { AddMaterialScreenRoute } from './add-material.types'
import { useForm } from 'react-hook-form'
import {
  MaterialCreationSchemaType,
  MaterialCreationSchemaTypeOutput,
  MaterialCreationSchema,
} from './add-material.utils'
import { zodResolver } from '@hookform/resolvers/zod'
import { Material } from '@src/models/material'

export const useAddMaterialScreen = () => {
  const { goBack } = useNavigation()
  const { params: { materialID } = {} } = useRoute<AddMaterialScreenRoute>()
  const isEditingMaterial = !!materialID
  const [currentMaterial, setCurrentMaterial] = useState<Material | null>()
  const form = useForm<MaterialCreationSchemaType, any, MaterialCreationSchemaTypeOutput>({
    resolver: zodResolver(MaterialCreationSchema),
    defaultValues: { unit: 'UN', name: '', imageBase64: undefined },
    values: currentMaterial?.toJSON() as Material | undefined,
  })

  console.log(form.formState.errors)

  const onSubmit = (fields: MaterialCreationSchemaTypeOutput) => {
    if (currentMaterial) return currentMaterial.update(fields).then(goBack)
    Material.create(fields)
      .then(() => form.reset())
      .then(() => form.setFocus('name'))
      .catch(console.error)
  }

  const takeMaterialPicture = () => {
    openCamera({
      width: 800,
      height: 800,
      cropping: true,
      includeBase64: true,
    }).then(image => {
      if ('data' in image && image.data)
        form.setValue('imageBase64', image.data ? 'data:image/png;base64,' + image.data : undefined)
    })
  }

  useEffect(() => {
    if (materialID) Material.getMaterial(materialID).then(setCurrentMaterial)
  }, [form, materialID])

  return { form, onSubmit, isEditingMaterial, takeMaterialPicture }
}
