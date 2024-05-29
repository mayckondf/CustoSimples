import { FieldPath, FieldValues } from 'react-hook-form'
import { HelperTextProps, TextInputProps } from 'react-native-paper'

export type HelperInputProps = { type?: HelperTextProps['type']; message?: string }
export type CustomProps = { helper?: HelperInputProps }

export type InputFieldProps<T extends FieldValues> = TextInputProps &
  CustomProps & { name: FieldPath<T> }
