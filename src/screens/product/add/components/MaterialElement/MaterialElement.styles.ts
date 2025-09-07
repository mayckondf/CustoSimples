import { IconButton } from 'react-native-paper'
import styled from 'styled-components/native'

export const S = {
  Container: styled.View`
    border: 1px solid #cecece;
    border-radius: 8px;
    padding: 8px;
  `,
  ButtonIcon: styled(IconButton)`
    margin: 0;
  `,
  HorizontalContainer: styled.View`
    flex-direction: row;
    align-items: center;
    gap: 8px;
  `,
  ActionContainer: styled.View`
    flex-direction: row;
    align-items: center;
    gap: 8px;
    margin: 8px 0;
  `,
  Flex: styled.View`
    flex: 1;
  `,
  Image: styled.Image`
    width: 80px;
    height: 80px;
    border-radius: 4px;
    margin-right: 8px;
  `,
}
