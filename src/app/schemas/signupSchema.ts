import {z} from 'zod'
const usernamevalidation = z
  .string()
  .min(2, "username must be atleast 2 characters")
  .max(20, "username must be on the 20 character")
  .regex(/^[A-Za-z0-9_]+$/, "Username must not contain special character")

const signupSchema = z.object({
  username: usernamevalidation,
  email: z.string().email({ message: "invalid email" }),
  password: z.string().min(6, { message: "password must be 8" })
})

export { usernamevalidation, signupSchema }