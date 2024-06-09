import { HomeScreenRouteParams } from '@screens/home'
import { AddMaterialScreenRouteParams } from '@screens/material/add'
import { ListMaterialScreenRouteParams } from '@screens/material/list'
import { MenuMaterialScreenRouteParams } from '@screens/material/menu'
import { AddProductScreenRouteParams } from '@screens/product/add'
import { ListProductScreenRouteParams } from '@screens/product/list'
import { MenuProductScreenRouteParams } from '@screens/product/menu'

export type MainRoutes = {
  ['home']?: HomeScreenRouteParams
  ['config']?: HomeScreenRouteParams
  ['material-menu']?: MenuMaterialScreenRouteParams
  ['material-add']?: AddMaterialScreenRouteParams
  ['material-list']?: ListMaterialScreenRouteParams
  ['product-menu']?: MenuProductScreenRouteParams
  ['product-add']?: AddProductScreenRouteParams
  ['product-list']?: ListProductScreenRouteParams
}
