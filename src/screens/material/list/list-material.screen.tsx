import { ListRenderItem } from 'react-native'
import { TextInput } from 'react-native-paper'

import { Material } from '@src/models/material'
import { MaterialCard } from '@src/components/Material'

import { useListScreen } from './list-material.logic'
import { S } from './list-material.styles'

export const ListMaterialScreen: React.FC = () => {
  const { materials, searchTerm, setSearchTerm, onPressEditMaterial, onPressDeleteMaterial } =
    useListScreen()

  const renderMaterial: ListRenderItem<Material> = ({ item }) => {
    return (
      <MaterialCard
        material={item}
        onPressEdit={onPressEditMaterial}
        onPressDelete={onPressDeleteMaterial}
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
      <S.FlatList data={materials} renderItem={renderMaterial} />
    </S.Container>
  )
}
