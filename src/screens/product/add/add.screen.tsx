import { FormProvider, useWatch } from 'react-hook-form'
import { NumberInput, TextInput } from '@src/components/inputs'
import { Button } from 'react-native-paper'

import { formatMoney } from '@src/utils/currency'
import { MaterialElement } from './components/MaterialElement'
import { useAddProductScreen } from './add.logic'
import { ProductSchemaType } from './add.utils'
import { S } from './add.styles'
import { getConfigStore } from '@screens/config/config.logic'
import ImagePicker from 'react-native-image-crop-picker'

export const AddProductScreen: React.FC = () => {
  const { deliveryRate, laborRate } = getConfigStore()

  const {
    form,
    materials,
    totalCostPrice,
    goToSelectMaterial,
    handleDeleteMaterial,
    handleSaveProduct,
  } = useAddProductScreen()

  const imageContent = useWatch({ control: form.control, name: 'imageBase64' })
  const typeOfWeight = useWatch({
    control: form.control,
    name: 'typeOfWeight',
    defaultValue: 'wax',
  })

  const takeMaterialPicture = () => {
    ImagePicker.openCamera({
      width: 800,
      height: 800,
      cropping: true,
      includeBase64: true,
    }).then(image => {
      if ('data' in image)
        form.setValue('imageBase64', image.data ? 'data:image/png;base64,' + image.data : undefined)
    })
  }

  return (
    <FormProvider {...form}>
      <S.Container>
        <S.ImageWrapper onPress={takeMaterialPicture}>
          <S.Image source={{ uri: imageContent }} />
          <S.AddImageText>Adicionar{'\n'}imagem</S.AddImageText>
        </S.ImageWrapper>
        <TextInput<ProductSchemaType> label="Nome do Produto" name="name" />
        <NumberInput<ProductSchemaType> label="Peso em gramas" name="weight" />
        <S.TypeOfWeight>
          <S.TypeOfWeightOption
            selected={typeOfWeight === 'wax'}
            onPress={() => form.setValue('typeOfWeight', 'wax')}>
            <S.TypeOfWeightText selected={typeOfWeight === 'wax'}>Peso da cera</S.TypeOfWeightText>
          </S.TypeOfWeightOption>
          <S.TypeOfWeightOption
            selected={typeOfWeight === 'water'}
            onPress={() => form.setValue('typeOfWeight', 'water')}>
            <S.TypeOfWeightText selected={typeOfWeight === 'water'}>
              Peso em água
            </S.TypeOfWeightText>
          </S.TypeOfWeightOption>
        </S.TypeOfWeight>
        <S.SectionTitle>Materiais</S.SectionTitle>
        <S.MaterialContainer>
          {materials?.map(({ material }, index) => (
            <MaterialElement
              key={material.name}
              material={material}
              handleDeleteMaterial={() => handleDeleteMaterial(material)}
              name={`materialQuantities.${index}`}
            />
          ))}
        </S.MaterialContainer>
        <S.TotalValue>valor total de custo: {formatMoney(totalCostPrice)}</S.TotalValue>
        <S.Suggestion>
          {`sugestão:\n\t+ Frete de ${formatMoney(
            totalCostPrice * (deliveryRate / 100)
          )} (${deliveryRate}%)\n\t+ Mão de obra ${formatMoney(
            totalCostPrice
          )} (${laborRate}%)\n\n\t valor total de venda ${formatMoney(
            totalCostPrice * (1 + deliveryRate / 100) * (laborRate / 100 + 1)
          )} `}
        </S.Suggestion>
        <Button style={{ marginBottom: 8 }} mode="outlined" onPress={goToSelectMaterial}>
          Adicionar Material
        </Button>
        <Button mode="contained" onPress={form.handleSubmit(handleSaveProduct)}>
          Salvar o Produto
        </Button>
      </S.Container>
    </FormProvider>
  )
}
