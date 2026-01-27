import { createUser } from "@/shared/repository";

jest.mock("@/shared/repository", () => {
  createUser: jest.fn()
})

describe("createUserService", () => {
  it("returns user", async () => {
    (createUser as jest.Mock).mockResolvedValue({
      email: "example@gmail.com"
    })
  })
})
