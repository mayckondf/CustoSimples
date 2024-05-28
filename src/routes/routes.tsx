import { NavigationContainer } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { HomeScreen } from '../screens/home'
import { MainRoutes } from './routes.types'
import { MenuMaterialScreen } from '@screens/material/menu'
import { AddMaterialScreen } from '@screens/material/add'

const { Navigator, Screen } = createNativeStackNavigator<MainRoutes>()

export const Routes: React.FC = () => {
  return (
    <NavigationContainer>
      <Navigator>
        <Screen name="home" options={{ headerTitle: 'Início' }} component={HomeScreen} />
        <Screen
          name="material-menu"
          options={{ headerTitle: 'Materiais' }}
          component={MenuMaterialScreen}
        />
        <Screen
          name="material-add"
          options={{ headerTitle: 'Adicionar Material' }}
          component={AddMaterialScreen}
        />
      </Navigator>
    </NavigationContainer>
  )
}
