import { useRoute } from '@react-navigation/native'

import { ConfigScreensRouteParams } from './config.types'
import { create } from 'zustand'
import { combine } from 'zustand/middleware'
import { useForm } from 'react-hook-form'
import { ConfigSchema } from './config.utils'

const useConfigStore = create(
  combine({ laborRate: 150, deliveryRate: 20 }, set => ({
    setConfigStore: set,
  }))
)

export const getConfigStore = useConfigStore.getState

export const useConfigScreensScreen = () => {
  const {} = useRoute<ConfigScreensRouteParams>()
  const form = useForm<ConfigSchema>({
    defaultValues: getConfigStore(),
  })

  const handleSave = (params: ConfigSchema) => {
    getConfigStore().setConfigStore(params)
  }

  return { form, handleSave }
}
