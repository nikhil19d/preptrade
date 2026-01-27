import z from "zod";
import { EmailSchema, PasswordSchema, PayloadSchema, TempUserSchema, UserSchema, VerifyEmailSchema } from "./schema";

export type EmailType = z.infer<typeof EmailSchema>
export type PasswordType = z.infer<typeof PasswordSchema>
export type UserType = z.infer<typeof UserSchema>
export type TempUserType = z.infer<typeof TempUserSchema>
export type PayloadType = z.infer<typeof PayloadSchema>
export type VerifyEmailType = z.infer<typeof VerifyEmailSchema>

