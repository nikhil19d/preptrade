import { createUser } from "@/shared/repository";
import { Compare } from "@/utils/password";
import { UserType, EmailType, TempUserType } from "@/shared/types";
import { findUserByEmail, setPassword, setTempUser, dropTempUser, getTempUser } from "@/shared/repository";
import { generateOTP } from "@/utils/otp";
import { BadRequestError, NotFoundError } from "@/shared/errors";

export const createUserService = async (data: UserType) => {
  return await createUser(data)
}

export const updatePasswordService = async (data: UserType) => {
  return await setPassword(data.email, data.password)
}

export const emailExistsService = async (email: EmailType) => {
  const isEmail = await findUserByEmail(email)
  if (isEmail) throw new BadRequestError('email already exists')
  return false
}

export const otpService = async () => {
  const { otp, hashOtp } = await generateOTP()
  const tempData: TempUserType = {
    otp: hashOtp,
    attempts: 1
  }
  return {
    otp,
    tempData
  }
}

export const setTempUserService = async (email: EmailType, data: TempUserType) => {
  return await setTempUser(email, JSON.stringify(data))
}

export const tempUserExistsService = async (email: EmailType) => {
  const isTempUser = await getTempUser(email)
  if (!isTempUser) throw new NotFoundError(`otp expired or not found`)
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
