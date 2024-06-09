import { ListRenderItem } from 'react-native'
import { TextInput } from 'react-native-paper'

import { Material } from '@src/models/material'
import { MaterialCard } from '@src/components/Material'

import { useListScreen } from './list-material.logic'
import { S } from './list-material.styles'

export const ListMaterialScreen: React.FC = () => {
  const {
    materials,
    searchTerm,
    isSelecting,
    setSearchTerm,
    onSelectMaterial,
    onPressEditMaterial,
    onPressDeleteMaterial,
  } = useListScreen()

  const renderMaterial: ListRenderItem<Material> = ({ item }) => {
    return (
      <MaterialCard
        selection={isSelecting}
        material={item}
        onSelect={onSelectMaterial}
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
        label="Pesquise por nome do material"
      />
      <S.FlatList data={materials} renderItem={renderMaterial} />
    </S.Container>
  )
}
