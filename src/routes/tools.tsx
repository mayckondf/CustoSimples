import { createNavigationContainerRef, NavigationState } from '@react-navigation/native'

import { getLastElement } from '@src/utils/array'

export const navigationRef = createNavigationContainerRef()

type StackState = ReturnType<typeof navigationRef.getState>
type NavigationRoute = NavigationState['routes'][number]['state']
type Navigate = typeof navigationRef.navigate
type Reset = typeof navigationRef.reset

export const navigate: Navigate = (...params) => {
  if (navigationRef.isReady()) {
    navigationRef.navigate(...(params as any))
  }
}

export const setParams = (params: any) => {
  if (navigationRef.isReady()) {
    navigationRef.setParams(params)
  }
}

export const reset: Reset = (...params) => {
  if (navigationRef.isReady()) {
    navigationRef.reset(...params)
  }
}

const navigateToPreviousStackByState = (
  state: StackState | NavigationRoute,
  quantity: number,
  params: { [key: string]: unknown }
) => {
  const previousRoute = state?.routes[state?.routes.length - 1 - quantity]
  if (!previousRoute) return

  let previousParams, previousState

  if (previousRoute.state?.history) {
    previousState = previousRoute.state?.routes.find(
      ({ key }) => key === getLastElement(previousRoute.state?.history as { key: string }[]).key
    )
  } else {
    previousState = getLastElement(previousRoute.state?.routes as { [key: string]: {} }[])
  }

  if (previousState) {
    previousParams = {
      ...(previousState ? previousState.params : {}),
    } as typeof previousRoute
  } else {
    previousParams = (previousRoute?.params as { params: unknown })?.params || {}
  }

  const screen =
    previousState?.name ||
    (previousRoute?.params ? (previousRoute?.params as { screen?: string })?.screen : undefined)

  const forwardRoute = [
    previousRoute?.name,
    {
      ...(screen ? { screen } : {}),
      params: { ...previousParams, ...params },
    },
  ] as never

  navigate(...forwardRoute)
}

const navigateToPreviousRouteByState = (
  state: StackState | NavigationRoute,
  quantity: number,
  params: { [key: string]: unknown }
) => {
  const previousRoute = state?.routes[state?.routes.length - 1 - quantity]
  if (!previousRoute) return

  const previousParams = {
    ...(previousRoute.state?.routes[previousRoute.state?.routes.length - 1].params || {}),
  } as typeof previousRoute

  const forwardRoute = [previousRoute?.name, { ...previousParams, ...params }] as never

  navigate(...forwardRoute)
}

export const navigateBackWithParams = ({
  params,
  type = 'route',
  quantity = 1,
}: {
  params: unknown
  type?: 'route' | 'stack'
  quantity?: number
}) => {
  try {
    const currentState = navigationRef.getState()

    if (type === 'route') {
      const previousRoute = currentState?.routes[currentState.routes.length - 2].state
      return navigateToPreviousRouteByState(
        previousRoute,
        quantity,
        params as { [key: string]: unknown }
      )
    }

    navigateToPreviousStackByState(currentState, quantity, params as { [key: string]: unknown })
  } catch (e) {
    console.error(e)
  }
}
