import z from "zod";

export const EmailSchema = z.string().email()
export const PasswordSchema = z.string().min(8)
export const UserSchema = z.object({
  email: EmailSchema,
  password: PasswordSchema
})
export const TempUserSchema = z.object({
  otp: z.string().min(6).max(6),
  attempts: z.number().max(5)
})
export const PayloadSchema = z.object({
  id: z.string(),
  email: EmailSchema
})
export const VerifyEmailSchema = z.object({
  email: z.string().email(),
  otp: z.string().min(6)
})

