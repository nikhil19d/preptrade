import { EmailType, TempUserType, } from "./auth.types"
import { Compare } from "@/utils/password"
import { dropTempUser, findUserByEmail, getTempUser, setTempUser } from "./auth.repository"
import { UserType } from "../user/user.types"


export const userExistsService = async (data: UserType) => {
  const isUser = await findUserByEmail(data.email)
  if (!isUser) throw new Error(`user doesn't exists`)
  const isValid = await Compare(data.password, isUser.password)
  if (!isValid) throw new Error(`invalid credentials`)
  return isUser
}

export const emailExistsService = async (email: string) => {
  const isEmail = await findUserByEmail(email)
  if (isEmail) throw new Error('email already exists')
  return false
}

export const tempUserExistsService = async (key: string) => {
  const isTempUser = await getTempUser(key)
  if (!isTempUser) throw new Error(`otp expired or not found`)
  return isTempUser
}

export const verifyOtpService = async (key: string, otp: string, tempUser: TempUserType) => {
  const valid = await Compare(otp, tempUser.otp)
  if (!valid) {
    if (tempUser.attempts > 5) {
      await dropTempUser(key)
      throw new Error('too many attempts')
    }
    tempUser.attempts += 1
    await setTempUser(key, JSON.stringify(tempUser))
    return false
  }
  await dropTempUser(key)
  return true
}
