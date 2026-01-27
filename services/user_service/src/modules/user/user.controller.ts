import { Request, Response } from "express";
import { createUser, findUserByEmail } from "@/shared/repository";
import { Hash } from "@/utils/password";
import { generateAccess, generateRefresh } from "@/utils/tokens";
import { setRefresh } from "@/shared/repository";
import { accessOptions, refreshOptions } from "@/utils/cookieOptions";
import { PayloadType } from "@/shared/types";
import { UserSchema, VerifyEmailSchema, EmailSchema } from "@/shared/schema";
import { createUserService, emailExistsService, otpService, setTempUserService, updatePasswordService } from "./user.service";
import { verifyOtpService } from "./user.service";
import { tempUserExistsService } from "./user.service";
import { mailService } from "@/utils/mail";
import { asyncHandler } from "@/utils/asyncHandler";

export const registerUser = asyncHandler(async (req: Request, res: Response) => {
  const data = UserSchema.parse(req.body)
  const hash = await Hash(data.password)
  const userData = { ...data, password: hash }
  const user = await createUserService(userData)
  const payload: PayloadType = {
    id: user.id,
    email: data.email
  }
  const access = generateAccess(payload)
  const refresh = generateRefresh(payload)
  await setRefresh(user.id, await Hash(refresh))
  res.cookie("accessToken", access, accessOptions)
  res.cookie("refreshToken", refresh, refreshOptions)
  return res.status(200).json({
    success: true,
    data: user
  })
})

export const resetPasswordController = asyncHandler(async (req: Request, res: Response) => {
  const data = UserSchema.parse(req.body)
  const user = await findUserByEmail(data.email)
  if (!user) throw new Error('user doesnt exists')
  await updatePasswordService(data)
  return res.status(200).json({
    success: true,
    message: `reset successful`
  })
})

export const mailController = asyncHandler(async (req: Request, res: Response) => {
  const data = req.body
  const email = EmailSchema.parse(data)
  await emailExistsService(email)
  const generate = await otpService()
  await setTempUserService(email, generate.tempData)
  const mail = await mailService({ email: data.email, otp: generate.otp })
  return res.status(200).json({
    success: true,
    message: mail
  })
})

export const verifyMailController = asyncHandler(async (req: Request, res: Response) => {
  const data = VerifyEmailSchema.parse(req.body)
  const tempUser = await tempUserExistsService(data.email)
  const isValid = await verifyOtpService(data.email, data.otp, JSON.parse(tempUser))
  if (!isValid) return res.status(400).json({
    success: false,
    message: `otp doesn't match`
  })
  return res.status(200).json({
    success: true,
    message: 'otp verified'
  })
})
