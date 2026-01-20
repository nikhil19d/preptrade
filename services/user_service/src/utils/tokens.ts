import jwt from "jsonwebtoken"
import { TokenPayload } from "@/modules/auth/auth.types"
export const generateAccess = (payload: {
  id: string,
  email: string
}) => {
  return jwt.sign(payload, process.env.ACCESS_SECRET!, { expiresIn: "15m" })
}

export const generateRefresh = (payload: {
  id: string,
  email: string
}) => {
  return jwt.sign(payload, process.env.REFRESH_SECRET!, { expiresIn: "7d" })
}

export const verifyAccess = (token: string): TokenPayload => {
  const verify = jwt.verify(token, process.env.ACCESS_SECRET!)
  if (typeof verify === "string") throw new Error("Invalid token")
  return verify as TokenPayload
}

export const verifyRefresh = (token: string): TokenPayload => {
  const verify = jwt.verify(token, process.env.REFRESH_SECRET!)
  if (typeof verify === "string") throw new Error("Invalid token")
  return verify as TokenPayload
}
