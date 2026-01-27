import { Compare } from "@/utils/password"
import { findUserByEmail } from "@/shared/repository"
import { EmailType, UserType } from "@/shared/types"
import { BadRequestError, NotFoundError, UnauthorizedError } from "@/shared/errors"


export const userExistsService = async (data: UserType) => {
  const isUser = await findUserByEmail(data.email)
  if (!isUser) throw new NotFoundError()
  const isValid = await Compare(data.password, isUser.password)
  if (!isValid) throw new UnauthorizedError(`invalid credentials`)
  return isUser
}

export const emailExistsService = async (email: EmailType) => {
  const isEmail = await findUserByEmail(email)
  if (isEmail) throw new BadRequestError('email already exists')
  return false
}



