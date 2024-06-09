import { NavigationContainer } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { HomeScreen } from '../screens/home'
import { MainRoutes } from './routes.types'
import { MenuMaterialScreen } from '@screens/material/menu'
import { AddMaterialScreen } from '@screens/material/add'
import { ListMaterialScreen } from '@screens/material/list'
import { MenuProductScreen } from '@screens/product/menu'
import { AddProductScreen } from '@screens/product/add'
import { navigationRef } from './tools'
import { ListProductScreen } from '@screens/product/list'
import { ConfigScreen } from '@screens/config'

const { Navigator, Screen } = createNativeStackNavigator<MainRoutes>()

export const Routes: React.FC = () => {
  return (
    <NavigationContainer ref={navigationRef}>
      <Navigator>
        <Screen name="home" options={{ headerTitle: 'Início' }} component={HomeScreen} />
        <Screen name="config" options={{ headerTitle: 'Configurações' }} component={ConfigScreen} />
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
        <Screen
          name="product-menu"
          options={{ headerTitle: 'Produtos' }}
          component={MenuProductScreen}
        />
        <Screen
          name="product-add"
          options={{ headerTitle: 'Adicionar' }}
          component={AddProductScreen}
        />
        <Screen
          name="product-list"
          options={{ headerTitle: 'Lista' }}
          component={ListProductScreen}
        />
      </Navigator>
    </NavigationContainer>
  )
}
