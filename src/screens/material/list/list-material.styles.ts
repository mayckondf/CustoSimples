import { Material } from '@src/models/material'
import { FlatList } from 'react-native'
import styled from 'styled-components/native'

export const S = {
  Container: styled.View`
    flex: 1;
    padding: 8px;
    gap: 8px;
    background-color: #fff;
  `,
  FlatList: styled(FlatList<Material>).attrs({
    contentContainerStyle: { gap: 8, paddingBottom: 24 },
    showsVerticalScrollIndicator: false,
  })``,
}
