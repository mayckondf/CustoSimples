import { RouteProp } from '@react-navigation/native'
import { MainRoutes } from '@src/routes'

export type AddProductScreenRouteParams = { materialID: string } | { productID: string }
export type AddProductRouteParams = RouteProp<MainRoutes, 'product-add'>
