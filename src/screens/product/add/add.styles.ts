import styled from 'styled-components/native'

export const S = {
  Container: styled.ScrollView.attrs(({ theme }) => {
    return { contentContainerStyle: { paddingBottom: theme.safeArea.bottom + 12 } }
  })`
    flex: 1;
    padding: 16px;
  `,
  SectionTitle: styled.Text`
    margin-bottom: 8px;
    font-size: 14px;
    color: #535353;
  `,
  MaterialContainer: styled.View`
    margin-bottom: 16px;
    gap: 8px;
  `,
  TotalValue: styled.Text`
    font-size: 16px;
    font-weight: 500;
    margin-bottom: 8px;
  `,
  Suggestion: styled.Text`
    font-size: 14px;
    font-weight: 400;
    margin-bottom: 16px;
  `,
}
