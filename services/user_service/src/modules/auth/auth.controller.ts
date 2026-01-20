import { Request, Response } from "express";
import { emailExistsService, tempUserExistsService, userExistsService, verifyOtpService } from "./auth.service";
import { generateAccess, generateRefresh, verifyRefresh } from "@/utils/tokens";
import { PayloadType, TempUserType } from "./auth.types";
import { accessOptions, refreshOptions } from "@/utils/cookieOptions";
import { findUserById, setRefresh, setTempUser } from "./auth.repository";
import { Compare, Hash } from "@/utils/password";
import { EmailSchema, VerifyEmailSchema } from "./auth.schema";
import { generateOTP } from "@/utils/otp";
import { mailService } from "@/utils/mail";
import { userSchema } from "../user/user.schema";

export const logInContoller = async (req: Request, res: Response) => {
  try {
    const data = userSchema.parse(req.body)
    const user = await userExistsService(data)
    const payload: PayloadType = {
      id: user.id,
      email: user.email
    }
    const access = generateAccess(payload)
    const refresh = generateRefresh(payload)
    await setRefresh(user.id, await Hash(refresh))
    res.cookie("accessToken", access, accessOptions)
    res.cookie("refreshToken", refresh, refreshOptions)
    return res.status(200).json({
      success: true,
      message: `user logged in successfully`
    })
  } catch (e) {
    return res.status(500).json({
      success: false,
      message: e
    })
  }
}

export const refreshController = async (req: Request, res: Response) => {
  const refreshToken = req.cookies.refreshToken
  if (!refreshToken) throw new Error('login required')
  try {
    const verify = verifyRefresh(refreshToken)
    const user = await findUserById(verify.id)
    const isValid = Compare(refreshToken, user.refresh!)
    if (!isValid) throw new Error('login required')
    const payload: PayloadType = {
      id: user.id,
      email: user.email
    }
    const accessToken = generateAccess(payload)
    res.cookie("accessToken", accessToken, accessOptions)
    return res.status(200).json({
      success: true,
      message: `new accessToken generated successfully`
    })
  } catch (e) {
    return res.status(500).json({
      success: false,
      message: e
    })
  }
}

export const logOutController = async (req: Request, res: Response) => {
  await setRefresh(req.user.id, null)
  res.clearCookie("accessToken")
  res.clearCookie("refreshToken")
  return res.status(200).json({
    success: true,
    message: `user signed out`
  })
}
export const mailRegisterController = async (req: Request, res: Response) => {
  try {
    const data = EmailSchema.parse(req.body)
    await emailExistsService(data.email)
    const generate = await generateOTP()
    const tempData: TempUserType = {
      otp: generate.hashOtp,
      attempts: 1
    }
    const value: string = JSON.stringify(tempData)
    await setTempUser(data.email, value)
    const mail = await mailService({ email: data.email, otp: generate.otp })
    return res.status(200).json({
      success: true,
      message: mail
    })
  } catch (e) {
    return res.status(500).json({
      success: false,
      message: e
    })
  }
}

export const verifyMailController = async (req: Request, res: Response) => {
  try {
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
  } catch (e) {
    return res.status(500).json({
      success: false,
      message: e
    })
  }
}
