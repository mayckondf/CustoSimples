import { IconButton } from 'react-native-paper'
import styled from 'styled-components/native'

export const S = {
  Container: styled.TouchableOpacity`
    border-radius: 8px;
    border: 1px solid #cecece;
    padding: 8px;
  `,
  HorizontalContent: styled.View`
    flex-direction: row;
    align-items: center;
  `,
  InfoContainer: styled.View`
    flex: 1;
  `,
  Name: styled.Text`
    font-size: 16px;
    font-weight: 600;
    padding-bottom: 4px;
  `,
  weight: styled.Text`
    font-size: 14px;
    font-weight: 400;
    padding-bottom: 8px;
  `,
  Materials: styled.Text``,
  IconButton: styled(IconButton).attrs({
    size: 20,
  })`
    margin: 0;
  `,
  Image: styled.Image`
    width: 280px;
    height: 280px;
    border-radius: 4px;
    margin-right: 8px;
    align-self: center;
    margin: 12px 16px 20px 16px;
    border-radius: 16px;
  `,
}
