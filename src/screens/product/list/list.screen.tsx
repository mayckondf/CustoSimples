import { TextInput } from 'react-native-paper'
import { useListProductScreen } from './list.logic'
import { S } from './list.styles'
import { ProductCard } from '@src/components/Product/Product'
import { ListRenderItem } from 'react-native'
import { Product } from '@src/models/products'

export const ListProductScreen: React.FC = () => {
  const {
    products,
    searchTerm,
    // isSelecting,
    setSearchTerm,
    onSelectProduct,
    onPressEditProduct,
    onPressDeleteProduct,
  } = useListProductScreen()

  const renderProduct: ListRenderItem<Product> = ({ item }) => {
    return (
      <ProductCard
        product={item}
        selection={false}
        onSelect={onSelectProduct}
        onPressEdit={onPressEditProduct}
        onPressDelete={onPressDeleteProduct}
      />
    )
  }

  return (
    <S.Container>
      <TextInput
        onChangeText={setSearchTerm}
        value={searchTerm}
        label="Pesquise por nome do produto"
      />
      <S.FlatList data={products} renderItem={renderProduct} />
    </S.Container>
  )
}
