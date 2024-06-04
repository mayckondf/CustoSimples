import { RouteProp } from '@react-navigation/native'
import { MainRoutes } from '@src/routes'

export type AddMaterialScreenRouteParams = { materialID?: string }
export type AddMaterialScreenRoute = RouteProp<MainRoutes, 'material-add'>
