import { NavigationContainer } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { HomeScreen } from '../screens/home'
import { MainRoutes } from './routes.types'
import { MenuMaterialScreen } from '@screens/material/menu'
import { AddMaterialScreen } from '@screens/material/add'
import { ListMaterialScreen } from '@screens/material/list'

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
          options={{ headerTitle: 'Adicionar' }}
          component={AddMaterialScreen}
        />
        <Screen
          name="material-list"
          options={{ headerTitle: 'Lista' }}
          component={ListMaterialScreen}
        />
      </Navigator>
    </NavigationContainer>
  )
}
