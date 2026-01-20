import crypto from "crypto"
import { Hash } from "./password"

export const generateOTP = async () => {
  const otp = crypto.randomInt(100000, 100000).toString()
  const hashOtp = await Hash(otp)
  return {
    otp, hashOtp
  }
}
