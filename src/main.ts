import * as z from "zod"
import * as myZ from "./my-zod"
import { runTests } from "./test"

const myZodSchema = myZ.object({
  name: myZ.optional(myZ.string().min(4)),
  age: myZ.number().min(40).optional(),
})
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

runTests()
