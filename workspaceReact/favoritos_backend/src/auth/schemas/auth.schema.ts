import z from "zod"
import { TypeOf } from "zod/v3"

export const registerSchema = z.strictObject({
    email: z.string().trim().toLowerCase().max(254).pipe(z.email()),
    password: z.string().min(3).max(12).trim()
})

export type RegisterInput = z.infer<typeof registerSchema>