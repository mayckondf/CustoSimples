import { HomeScreenRouteParams } from '@screens/home'
import { AddMaterialScreenRouteParams } from '@screens/material/add'
import { ListMaterialScreenRouteParams } from '@screens/material/list'
import { MenuMaterialScreenRouteParams } from '@screens/material/menu'

export type MainRoutes = {
  ['home']?: HomeScreenRouteParams
  ['material-menu']?: MenuMaterialScreenRouteParams
  ['material-add']?: AddMaterialScreenRouteParams
  ['material-list']?: ListMaterialScreenRouteParams
}
