import styled from 'styled-components/native'

export const S = {
  Container: styled.View`
    flex: 1;
    padding: 16px;
  `,
  Image: styled.Image`
    flex: 1;
    z-index: 2;
  `,
  ImageWrapper: styled.TouchableOpacity`
    align-self: center;
    height: 150px;
    width: 150px;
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
}
