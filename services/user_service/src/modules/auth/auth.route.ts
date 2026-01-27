import { Router } from "express";
import { refreshController, logInContoller, logOutController } from "./auth.controller";

const authRouter = Router()

authRouter.post('/login', logInContoller)
authRouter.post('/logout', logOutController)
authRouter.post('/refresh', refreshController)
export default authRouter
