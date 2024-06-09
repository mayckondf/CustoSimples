import { NumberInput } from '@src/components/inputs'
import { useConfigScreensScreen } from './config.logic'
import { S } from './config.styles'
import { FormProvider } from 'react-hook-form'
import { ConfigSchema } from './config.utils'
import { Button, TextInput } from 'react-native-paper'

export const ConfigScreen: React.FC = () => {
  const { form, handleSave } = useConfigScreensScreen()

  return (
    <FormProvider {...form}>
      <S.Container>
        <NumberInput<ConfigSchema>
          label="taxa de mão de obra"
          name="laborRate"
          right={<TextInput.Affix text="%" />}
        />
        <NumberInput<ConfigSchema>
          label="taxa de frete"
          name="deliveryRate"
          right={<TextInput.Affix text="%" />}
        />
        <Button mode="contained" onPress={form.handleSubmit(handleSave)}>
          Aplicar Temporariamente
        </Button>
      </S.Container>
    </FormProvider>
  )
}
