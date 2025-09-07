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
  Image: styled.Image`
    flex: 1;
    z-index: 2;
  `,
  ImageWrapper: styled.TouchableOpacity`
    align-self: center;
    height: 250px;
    width: 250px;
    background: #cecece;
    margin-bottom: 8px;
    border-radius: 8px;
    overflow: hidden;
    justify-content: center;
  `,
  AddImageText: styled.Text`
    position: absolute;
    z-index: 1;
    font-size: 17px;
    font-weight: bold;
    align-self: center;
    text-align: center;
  `,
  TypeOfWeight: styled.View`
    flex-direction: row;
    width: 100%;
    margin-bottom: 16px;
  `,
  TypeOfWeightOption: styled.TouchableOpacity<{ selected: boolean }>`
    flex: 1;
    border-color: ${({ selected }) => (selected ? '#6750A4' : 'transparent')};
    padding: 8px;
    border-radius: 32px;
    border-width: 1.5px;
  `,
  TypeOfWeightText: styled.Text<{ selected: boolean }>`
    text-align: center;
    color: ${({ selected }) => (selected ? '#6750A4' : '#878787')};
    font-weight: ${({ selected }) => (selected ? 'bold' : 'light')};
  `,
}
