import { ArrayElement } from '@src/types/utils'
import { z } from 'zod'

const UNITS = ['un', 'kg', 'lt', 'ml', 'mg', 'g'] as const

export const MaterialSchema = z.object({
  _id: z.object({ toString: z.function().returns(z.string()) }),
  name: z
    .string({ required_error: 'Este campo é obrigatório' })
    .trim()
    .min(3, 'Precisa conter ao menos 3 letras'),
  unit: z
    .string({ required_error: 'Este campo é obrigatório' })
    .trim()
    .transform(value => value.toLowerCase() as ArrayElement<typeof UNITS>)
    .refine(value => UNITS.includes(value), {
      message: 'Unidade inválida, unidades aceitas são apenas: un, kg, lt, ml, mg',
    }),
  quantity: z
    .number({ required_error: 'Este campo é obrigatório' })
    .min(0, 'O valor precisa ser maior que 0'),
  price: z
    .number({ required_error: 'Este campo é obrigatório' })
    .min(0, 'O valor precisa ser maior que 0'),
  imageBase64: z.string().optional().nullable(),
})

export const MaterialCreationSchema = MaterialSchema.omit({ _id: true })

export type MaterialCreationSchemaType = z.input<typeof MaterialCreationSchema>
export type MaterialCreationSchemaTypeOutput = z.output<typeof MaterialCreationSchema>
export type MaterialSchemaType = z.input<typeof MaterialSchema>
