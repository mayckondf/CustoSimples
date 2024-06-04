import { useFocusEffect, useNavigation } from '@react-navigation/native'
import { Material } from '@src/models/material'
import { useCallback, useState } from 'react'
import { Alert } from 'react-native'
import { Results } from 'realm'

export const useListScreen = () => {
  const { navigate } = useNavigation()
  const [materials, setMaterials] = useState<Results<Material>>()
  const [searchTerm, setSearchTerm] = useState('')

  const filterMaterials = useCallback(() => {
    Material.getMaterials({ filter: ['name CONTAINS[c] $0', searchTerm] }).then(setMaterials)
  }, [searchTerm])

  const confirmDeleteMaterial = (material: Material) => {
    material.delete().then(filterMaterials)
  }

  const onPressEditMaterial = (material: Material) => {
    navigate('material-add', { materialID: material._id.toString() })
  }

  const onPressDeleteMaterial = (material: Material) => {
    Alert.alert('Deseja deletar o material:', `\n${material.name}`, [
      { text: 'não', style: 'cancel' },
      { text: 'sim', style: 'destructive', onPress: () => confirmDeleteMaterial(material) },
    ])
  }

  useFocusEffect(filterMaterials)

  return { materials, searchTerm, setSearchTerm, onPressEditMaterial, onPressDeleteMaterial }
}
