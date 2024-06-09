import { z } from 'zod'

export const configSchema = z.object({
  deliveryRate: z.number(),
  laborRate: z.number(),
})

export type ConfigSchema = z.input<typeof configSchema>
