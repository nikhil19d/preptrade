import redis from "@/utils/redis"
import prisma from "../../utils/prisma"
export const findUserByEmail = async (email: string) => {
  return await prisma.user.findUniqueOrThrow({
    where: { email }
  })
}

export const findUserById = async (id: string) => {
  return await prisma.user.findUniqueOrThrow({
    where: { id }
  })
}

export const setRefresh = async (id: string, refresh: string | null) => {
  return await prisma.user.update({
    where: { id },
    data: { refresh }
  })
}

export const setTempUser = async (key: string, value: string) => {
  return await redis.set(key, value, "EX", 300)
}

export const dropTempUser = async (key: string) => {
  return await redis.del(key)
}

export const getTempUser = async (key: string) => {
  return await redis.get(key)
}
