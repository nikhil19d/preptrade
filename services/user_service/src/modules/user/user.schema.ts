import { z } from "zod"

export const userSchema = z.object({
  email: z.string().email("invalid email"),
  password: z.string().min(8, "password must be atleast 8 characters")
})


