import { RouteProp } from '@react-navigation/native'
import { MainRoutes } from '@src/routes'

export type ListMaterialScreenRouteParams = { selection: boolean }
export type ListRouteParams = RouteProp<MainRoutes, 'material-list'>
