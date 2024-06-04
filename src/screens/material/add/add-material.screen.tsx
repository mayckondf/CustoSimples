import { Button } from 'react-native-paper'
import { FormProvider } from 'react-hook-form'
import { TextInput, NumberInput, CurrencyInput } from '@src/components/inputs'
import { useAddMaterialScreen } from './add-material.logic'
import { S } from './add-material.styles'
import type { MaterialSchemaType } from './add-material.utils'

export const AddMaterialScreen: React.FC = () => {
  const { form, onSubmit, isEditingMaterial } = useAddMaterialScreen()

  return (
    <FormProvider {...form}>
      <S.Container>
        <TextInput<MaterialSchemaType> label="Nome do Material" name="name" />
        <NumberInput<MaterialSchemaType> label="Quantidade" name="quantity" />
        <TextInput<MaterialSchemaType>
          label="Unidade"
          name="unit"
          maxLength={2}
          autoCapitalize="none"
          autoCorrect={false}
        />
        <CurrencyInput<MaterialSchemaType> label="Preço" name="price" />
        <Button mode="contained" onPress={form.handleSubmit(onSubmit)}>
          {isEditingMaterial ? 'Salvar Material' : 'Adicionar Material'}
        </Button>
      </S.Container>
    </FormProvider>
  )
}
