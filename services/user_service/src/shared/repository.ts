import prisma from "@/utils/prisma";
import { EmailType, UserType, PasswordType } from "@/shared/types";
import redis from "@/utils/redis"

export const createUser = (data: UserType) => {
  return prisma.user.create({ data })
}

export const findUserByEmail = (email: EmailType) => {
  return prisma.user.findUniqueOrThrow({
    where: { email }
  })
}

export const findUserById = (id: string) => {
  return prisma.user.findUniqueOrThrow({
    where: { id }
  })
}

export const setPassword = async (email: EmailType, password: PasswordType) => {
  return await prisma.user.update({
    where: { email },
    data: { password }
  })
}

export const setRefresh = async (id: string, refresh: string | null) => {
  return await prisma.user.update({
    where: { id },
    data: { refresh }
  })
}

export const setTempUser = async (key: EmailType, value: string) => {
  return await redis.set(key, value, "EX", 300)
}

export const dropTempUser = async (key: EmailType) => {
  return await redis.del(key)
}

export const getTempUser = async (key: EmailType) => {
  return await redis.get(key)
}
