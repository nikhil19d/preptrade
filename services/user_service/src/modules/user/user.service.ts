import { createUser } from "./user.repository";
import { UserType } from "./user.types";

export const registerUser = async (data: UserType) => {
  return await createUser(data)
}
