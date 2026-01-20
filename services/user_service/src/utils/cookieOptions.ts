import { CookieOptions } from "express";

export const accessOptions: CookieOptions = {
  httpOnly: true,
  sameSite: "strict",
  secure: true,
  maxAge: 15 * 60 * 100
}

export const refreshOptions: CookieOptions = {
  httpOnly: true,
  sameSite: "strict",
  secure: true,
  maxAge: 7 * 24 * 60 * 60 * 100
}
