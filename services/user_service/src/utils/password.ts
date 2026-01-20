import { compare, hash } from "bcryptjs"

export const Hash = (password: string) => {
  return hash(password, 10)
}

export const Compare = (password: string, hash: string) => {
  return compare(password, hash)
}
