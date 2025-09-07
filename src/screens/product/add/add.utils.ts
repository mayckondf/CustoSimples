import { Material } from '@src/models/material'
import { z } from 'zod'

export const ProductSchema = z.object({
  name: z
    .string({ required_error: 'Este campo é obrigatório' })
    .min(3, 'Precisa conter ao menos 3 letras'),
  weight: z
    .number({ required_error: 'Este campo é obrigatório' })
    .min(0, 'O valor precisa ser maior que 0'),
  materialQuantities: z.array(
    z.object({
      price: z.number().optional(),
      quantity: z.number(),
      material: z.instanceof(Material),
    })
  ),
  imageBase64: z.string().optional(),
  typeOfWeight: z.enum(['wax', 'water']).default('wax').optional(),
})

export type ProductSchemaType = z.input<typeof ProductSchema>
export type ProductSchemaTypeOutput = z.output<typeof ProductSchema>
