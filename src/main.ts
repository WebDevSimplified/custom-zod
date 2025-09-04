import * as z from "zod"
import * as myZ from "./my-zod"

const myZodSchema = myZ
  .string()
  .min(4)
  .toUpperCase()
  .transform(i => i.length)
  .default(3)
  .refine(i => i > 3, "Error")
const zodSchema = z
  .string()
  .min(4)
  .toUpperCase()
  .transform(i => i.length)
  .default(3)
  .refine(i => i > 3, "Error")

const val = "sdfsdf"

type zType = z.infer<typeof zodSchema>
type myZType = myZ.infer<typeof myZodSchema>

const myZodResult = myZodSchema.safeParse(val)
const zodResult = zodSchema.safeParse(val)

console.log(myZodResult.success ? myZodResult.data : "Invalid")
console.log(zodResult.success ? zodResult.data : "Invalid")
