import { VerifyEmailType } from "@/modules/auth/auth.types"
import nodemailer from "nodemailer"

export const mailService = async (data: VerifyEmailType) => {
  const transporter = nodemailer.createTransport({
    host: "smtp.ethereal.email",
    secure: false, // Use true for port 465, false for port 587
    auth: {
      user: process.env.ETHEREAL_USER!,
      pass: process.env.ETHEREAL_PASS!
    },
  })
  try {
    const info = await transporter.sendMail({
      from: process.env.ETHEREAL_USER!,
      to: data.email,
      subject: 'verify you email',
      html: `<div>
              <h1>verification code</h1>
              <p>${data.otp}</p>
              <span>valid for 5min</span>
            </div>`
    })
    return info.messageId
  } catch (e) {
    return e
  }
}
