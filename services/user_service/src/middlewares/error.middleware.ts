import { AppError } from "@/shared/errors";
import { NextFunction, Request, Response } from "express";

export const errorMiddlerware = (err: any, req: Request, res: Response, next: NextFunction) => {
  if (err instanceof AppError) {
    return res.status(err.statusCode).json(({
      success: false,
      message: err.message
    }))
  }
  return res.status(500).json({
    success: false,
    message: `server internal error`
  })
}
