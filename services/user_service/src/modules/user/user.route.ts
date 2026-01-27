import { Router } from "express";
import { mailController, registerUser, resetPasswordController, verifyMailController } from "./user.controller";

const userRouter = Router()
userRouter.post('/register', registerUser)
userRouter.post('/mail', mailController),
  userRouter.post('/verify_mail', verifyMailController)
userRouter.post('/forget_password', resetPasswordController)
export default userRouter
