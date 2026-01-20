import { z } from "zod"
import { PayloadSchema, EmailSchema, VerifyEmailSchema, TempUserSchema } from "./auth.schema"
import { JwtPayload } from "jsonwebtoken"

export type EmailType = z.infer<typeof EmailSchema>
export type VerifyEmailType = z.infer<typeof VerifyEmailSchema>
export type TempUserType = z.infer<typeof TempUserSchema>
export type PayloadType = z.infer<typeof PayloadSchema>

export interface TokenPayload extends JwtPayload {
  id: string,
  email: string
}
