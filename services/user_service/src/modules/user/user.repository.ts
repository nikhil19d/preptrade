import prisma from "../../utils/prisma";
import { UserType } from "./user.types";

export const createUser = (data: UserType) => {
  return prisma.user.create({
    data
  })
}

export const findUserByEmail = (email: string) => {
  return prisma.user.findUniqueOrThrow({
    where: {
      email
    }
  })
}

export const findUserById = (id: string) => {
  return prisma.user.findUniqueOrThrow({
    where: {
      id
    }
  })
}
