import express from "express"
import dotenv from "dotenv"
import userRouter from "./modules/user/user.route"
import authRouter from "./modules/auth/auth.route"
import cookieParser from "cookie-parser"
import { errorMiddlerware } from "./middlewares/error.middleware"
dotenv.config()

const app = express()
app.use(cookieParser())
app.use(express.json())
app.use("/user", userRouter)
app.use("/auth", authRouter)
app.use(errorMiddlerware)
export default app
