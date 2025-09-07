import { Button } from 'react-native-paper'
import { FormProvider, useWatch } from 'react-hook-form'
import { TextInput, NumberInput, CurrencyInput } from '@src/components/inputs'
import { useAddMaterialScreen } from './add-material.logic'
import { S } from './add-material.styles'
import type { MaterialCreationSchemaType } from './add-material.utils'

export const AddMaterialScreen: React.FC = () => {
  const { form, onSubmit, isEditingMaterial, takeMaterialPicture } = useAddMaterialScreen()

  const imageContent = useWatch({
    control: form.control,
    name: 'imageBase64',
  })

  return (
    <FormProvider {...form}>
      <S.Container>
        <S.ImageWrapper onPress={takeMaterialPicture}>
          {!!imageContent && <S.Image source={{ uri: imageContent }} />}
          <S.AddImageText>Adicionar{'\n'}imagem</S.AddImageText>
        </S.ImageWrapper>
        <TextInput<MaterialCreationSchemaType> label="Nome do Material" name="name" />
        <NumberInput<MaterialCreationSchemaType> label="Quantidade" name="quantity" />
        <TextInput<MaterialCreationSchemaType>
          label="Unidade"
          name="unit"
          maxLength={2}
          autoCapitalize="none"
          autoCorrect={false}
        />
        <CurrencyInput<MaterialCreationSchemaType> label="Preço" name="price" />
        <Button mode="contained" onPress={form.handleSubmit(onSubmit)}>
          {isEditingMaterial ? 'Salvar Material' : 'Adicionar Material'}
        </Button>
      </S.Container>
    </FormProvider>
  )
}
