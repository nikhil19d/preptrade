import { z } from "zod"

export const TempUserSchema = z.object({
  otp: z.string(),
  attempts: z.number().max(5)
})

export const EmailSchema = z.object({
  email: z.string().email()
})
export const VerifyEmailSchema = z.object({
  email: z.string().email(),
  otp: z.string().min(6)
})

export const PayloadSchema = z.object({
  id: z.string(),
  email: z.string().email()
})

