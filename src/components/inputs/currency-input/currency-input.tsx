import { Controller, FieldValues, useFormContext } from 'react-hook-form'
import { View } from 'react-native'
import { HelperText, TextInput as PaperTextInput } from 'react-native-paper'

import { S } from '../input.styles'
import type { CurrencyInputFieldProps } from './currency-input.types'

export const CurrencyInput = <T extends FieldValues>({
  name,
  helper,
  ...rest
}: CurrencyInputFieldProps<T>) => {
  const { control } = useFormContext<T>()

  return (
    <Controller
      name={name}
      control={control}
      render={({ field: { onChange, value, ...field }, fieldState: { error } }) => {
        const handleChangeText = (text: string) => {
          const numericText = text.replace(/[^0-9]/g, '')
          const numericValue = parseInt(numericText, 10) || 0
          if (!numericValue) return onChange(undefined)
          onChange((numericValue || 0) / 100)
        }

        const formatCurrency = () => {
          if (!value) return ''
          return value.toFixed(2).replace('.', ',')
        }

        return (
          <View>
            <PaperTextInput
              onChangeText={handleChangeText}
              value={formatCurrency()}
              keyboardType="number-pad"
              {...rest}
              {...field}
              left={<PaperTextInput.Affix text="R$ " />}
            />
            {Boolean(error?.message || helper?.message) && (
              <HelperText type={error ? 'error' : helper?.type || 'info'}>
                {error?.message || helper?.message}
              </HelperText>
            )}
            {!(error?.message || helper?.message) && <S.InputSeparator />}
          </View>
        )
      }}
    />
  )
}
