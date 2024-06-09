import { useFocusEffect, useNavigation, useRoute } from '@react-navigation/native'

import { ListProductRouteParams } from './list.types'
import { useCallback, useState } from 'react'
import { Product } from '@src/models/products'
import { Results } from 'realm'
import { Alert } from 'react-native'

export const useListProductScreen = () => {
  const {} = useRoute<ListProductRouteParams>()
  const { navigate } = useNavigation()
  const [searchTerm, setSearchTerm] = useState('')
  const [products, setProducts] = useState<Results<Product>>()

  const filterProducts = useCallback(() => {
    Product.getProducts({ filter: ['name CONTAINS[c] $0', searchTerm] }).then(setProducts)
  }, [searchTerm])

  const confirmDeleteProduct = (product: Product) => {
    product.delete().then(filterProducts)
  }

  const onPressEditProduct = (product: Product) => {
    navigate('product-add', { productID: product._id.toString() })
  }

  const onSelectProduct = (product: Product) => {
    navigate('product-add', { productID: product._id.toString() })
  }

  const onPressDeleteProduct = (product: Product) => {
    Alert.alert('Deseja deletar o product:', `\n${product.name}`, [
      { text: 'não', style: 'cancel' },
      { text: 'sim', style: 'destructive', onPress: () => confirmDeleteProduct(product) },
    ])
  }

  useFocusEffect(filterProducts)

  return {
    products,
    searchTerm,
    setSearchTerm,
    onPressDeleteProduct,
    onSelectProduct,
    onPressEditProduct,
  }
}
