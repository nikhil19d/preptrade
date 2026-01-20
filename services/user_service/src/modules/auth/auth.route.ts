import { Router } from "express";
import { mailRegisterController, refreshController, logInContoller, verifyMailController, logOutController } from "./auth.controller";

const authRouter = Router()

authRouter.post('/registerMail', mailRegisterController)
authRouter.post('/verifyMail', verifyMailController)
authRouter.post('/login', logInContoller)
authRouter.post('/logout', logOutController)
authRouter.post('/refresh', refreshController)
export default authRouter
