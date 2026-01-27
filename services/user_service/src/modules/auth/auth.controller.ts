import { Request, Response } from "express";
import { userExistsService } from "./auth.service";
import { generateAccess, generateRefresh, verifyRefresh } from "@/utils/tokens";
import { accessOptions, refreshOptions } from "@/utils/cookieOptions";
import { findUserById, setRefresh } from "@/shared/repository";
import { Compare, Hash } from "@/utils/password";
import { UserSchema } from "@/shared/schema";
import { PayloadType } from "@/shared/types";
import { asyncHandler } from "@/utils/asyncHandler";

export const logInContoller = asyncHandler(async (req: Request, res: Response) => {
  const data = UserSchema.parse(req.body)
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
})

export const refreshController = asyncHandler(async (req: Request, res: Response) => {
  const refreshToken = req.cookies.refreshToken
  if (!refreshToken) throw new Error('login required')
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
})

export const logOutController = asyncHandler(async (req: Request, res: Response) => {
  await setRefresh(req.user.id, null)
  res.clearCookie("accessToken")
  res.clearCookie("refreshToken")
  return res.status(200).json({
    success: true,
    message: `user signed out`
  })
})


