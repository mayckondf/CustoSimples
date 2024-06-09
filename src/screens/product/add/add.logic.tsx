import { useNavigation, useRoute } from '@react-navigation/native'

import { AddProductRouteParams } from './add.types'
import { useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { ProductSchema, ProductSchemaType, ProductSchemaTypeOutput } from './add.utils'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { Material } from '@src/models/material'
import { Alert } from 'react-native'
import { Product } from '@src/models/products'

export const useAddProductScreen = () => {
  const { params } = useRoute<AddProductRouteParams>()
  const isEditing = params && 'productID' in params
  const { navigate, goBack } = useNavigation()
  const [currentProduct, setCurrentProduct] = useState<Product | null>()

  const productValues = useMemo(() => {
    if (!currentProduct) return
    const props = currentProduct.toJSON() as ProductSchemaType
    return {
      ...props,
      materialQuantities: props.materialQuantities.map(({ quantity }, index) => ({
        quantity,
        material: currentProduct.materialQuantities[index].material,
      })),
    }
  }, [currentProduct])

  const form = useForm<ProductSchemaType, any, ProductSchemaTypeOutput>({
    resolver: zodResolver(ProductSchema),
    defaultValues: { materialQuantities: [], name: '' },
    values: productValues as ProductSchemaType,
  })

  const materials = useWatch({ control: form.control, name: 'materialQuantities' })

  const totalCostPrice = useMemo(
    () => materials.reduce((total, current) => total + (current.price || 0), 0),
    [materials]
  )

  const handleSaveProduct = (product: ProductSchemaTypeOutput) => {
    if (currentProduct) return currentProduct.update(product).then(goBack).catch(console.error)
    Product.create(product)
      .then(() => form.reset())
      .catch(console.error)
  }

  const goToSelectMaterial = () => {
    if (!form.getValues('weight')) return Alert.alert('Precisa informar o peso da vela primeiro')
    navigate('material-list', { selection: true })
  }

  const getDefaultMaterialQuantity = (material: Material) => {
    if (material.name.toLowerCase().includes('essência')) return 12
    if (material.name.toLowerCase().includes('cera')) return 88
    return 1
  }

  const handleParamsChanged = useCallback(
    ({ materialID }: { materialID: string }) => {
      if (materialID) {
        Material.getMaterial(materialID).then(material => {
          material &&
            form.setValue('materialQuantities', [
              ...form.getValues('materialQuantities'),
              { material, quantity: getDefaultMaterialQuantity(material) },
            ])
        })
      }
    },
    [form]
  )

  const handleDeleteMaterial = (material: Material) => {
    form.setValue(
      'materialQuantities',
      form.getValues('materialQuantities').filter(item => item.material.name !== material.name)
    )
  }

  useEffect(() => {
    if (params && 'materialID' in params) {
      handleParamsChanged(params)
      navigate('product-add')
    }
    if (params && 'productID' in params) {
      Product.getProduct(params.productID).then(setCurrentProduct)
    }
  }, [params, handleParamsChanged, navigate])

  return {
    form,
    isEditing,
    materials,
    totalCostPrice,
    goToSelectMaterial,
    handleSaveProduct,
    handleDeleteMaterial,
  }
}
