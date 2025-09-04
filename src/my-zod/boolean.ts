import { MyZodType } from "./base.ts"
import type { ParseContext } from "./types.ts"

export function boolean() {
  return new MyZodBoolean()
}

class MyZodBoolean extends MyZodType<boolean> {
  protected validate(ctx: ParseContext) {
    if (typeof ctx.value === "boolean") return ctx

    ctx.issues.push({
      message: "Expected boolean",
      path: [],
      fatal: true,
    })

    return ctx
  }
}
