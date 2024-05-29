import { Controller, FieldValues, useFormContext } from 'react-hook-form'
import { HelperText, TextInput as PaperTextInput } from 'react-native-paper'
import { View } from 'react-native'

import { S } from '../input.styles'
import type { TextInputFieldProps } from './text-input.types'

export const TextInput = <T extends FieldValues>({
  name,
  helper,
  ...rest
}: TextInputFieldProps<T>) => {
  const { control } = useFormContext<T>()

  return (
    <Controller
      name={name}
      control={control}
      render={({ field: { onChange, ...field }, fieldState: { error } }) => (
        <View>
          <PaperTextInput onChangeText={onChange} {...rest} {...field} />
          {Boolean(error?.message || helper?.message) && (
            <HelperText type={error ? 'error' : helper?.type || 'info'}>
              {error?.message || helper?.message}
            </HelperText>
          )}
          {!(error?.message || helper?.message) && <S.InputSeparator />}
        </View>
      )}
    />
  )
}
