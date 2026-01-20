import { Request, Response } from "express";
import { createUser } from "./user.repository";
import { Hash } from "../../utils/password";
import { generateAccess, generateRefresh } from "@/utils/tokens";
import { setRefresh } from "../auth/auth.repository";
import { accessOptions, refreshOptions } from "@/utils/cookieOptions";
import { PayloadType } from "../auth/auth.types";
import { userSchema } from "./user.schema";

export const registerUser = async (req: Request, res: Response) => {
  try {
    const data = userSchema.parse(req.body)
    const hash = await Hash(data.password)
    const userData = { ...data, password: hash }
    const user = await createUser(userData)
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
  } catch (e) {
    return res.status(500).json({
      success: false,
      message: e
    })
  }
}
