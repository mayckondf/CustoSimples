import { MainRoutes } from '@src/routes'

declare global {
  namespace ReactNavigation {
    interface RootParamList extends MainRoutes {}
  }
}
