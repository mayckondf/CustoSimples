import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { MaterialNavigatorParams } from './material.types'
import { AddMaterialScreen } from '@screens/material/add'
import { MenuMaterialScreen } from '@screens/material/menu'

const { Navigator, Screen } = createNativeStackNavigator<MaterialNavigatorParams>()

export const MaterialNavigator: React.FC = () => {
  return (
    <Navigator>
      <Screen name="Menu" options={{ headerShown: false }} component={MenuMaterialScreen} />
      <Screen name="Add" component={AddMaterialScreen} />
    </Navigator>
  )
}
