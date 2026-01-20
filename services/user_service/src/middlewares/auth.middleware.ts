import { verifyAccess } from "@/utils/tokens";
import { NextFunction, Request, Response } from "express";

export const auth = async (req: Request, res: Response, next: NextFunction) => {
  const accessToken = req.body.accessToken
  if (!accessToken) throw new Error("Unauthorized")
  try {
    const payload = verifyAccess(accessToken)
    const user = {
      id: payload.id,
      email: payload.email
    }
    req.user = user
    next()
  } catch (e) {
    return res.status(401).json({
      success: false,
      message: e
    })
  }
}
