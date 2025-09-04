import * as z from "./my-zod"

function assert(condition: boolean, message: string) {
  console.assert(condition, `❌ FAIL: ${message}`)
}

export function runTests() {
  testStrings()
  testNumbers()
  testBooleans()
  testLiterals()
  testEnums()
  testArrays()
  testObjects()
  testOptionalAndNullable()
  testTransforms()
  testDefaultsAndPrefaults()
  testComplexNested()
  testErrorHandling()
  testMultipleErrorsAndFatalBehavior()
}

function testStrings() {
  const stringSchema = z.string()

  // Basic string validation
  assert(stringSchema.parse("hello") === "hello", "Basic string parsing")
  assert(
    stringSchema.safeParse("test").success === true,
    "String safeParse success"
  )
  assert(
    stringSchema.safeParse(123).success === false,
    "String safeParse with number fails"
  )

  // String transformations
  const trimSchema = z.string().trim()
  assert(
    trimSchema.parse("  hello  ") === "hello",
    "String trim transformation"
  )

  const lowerSchema = z.string().toLowerCase()
  assert(
    lowerSchema.parse("HELLO") === "hello",
    "String toLowerCase transformation"
  )

  const upperSchema = z.string().toUpperCase()
  assert(
    upperSchema.parse("hello") === "HELLO",
    "String toUpperCase transformation"
  )

  // String validation with min/max
  const minSchema = z.string().min(3)
  assert(
    minSchema.safeParse("hello").success === true,
    "String min validation passes"
  )
  assert(
    minSchema.safeParse("hi").success === false,
    "String min validation fails"
  )

  // Email validation
  const emailSchema = z.email()
  assert(
    emailSchema.safeParse("test@example.com").success === true,
    "Email validation passes"
  )
  assert(
    emailSchema.safeParse("invalid-email").success === false,
    "Email validation fails"
  )

  // UUID validation
  const uuidSchema = z.uuid()
  assert(
    uuidSchema.safeParse("550e8400-e29b-41d4-a716-446655440000").success ===
      true,
    "UUID validation passes"
  )
  assert(
    uuidSchema.safeParse("invalid-uuid").success === false,
    "UUID validation fails"
  )

  // Chaining transformations
  const chainedSchema = z.string().trim().toLowerCase()
  assert(
    chainedSchema.parse("  HELLO  ") === "hello",
    "Chained string transformations"
  )
}

function testNumbers() {
  const numberSchema = z.number()

  // Basic number validation
  assert(numberSchema.parse(42) === 42, "Basic number parsing")
  assert(numberSchema.parse(3.14) === 3.14, "Float number parsing")
  assert(
    numberSchema.safeParse("123").success === false,
    "Number safeParse with string fails"
  )
  assert(
    numberSchema.safeParse(NaN).success === false,
    "Number safeParse with NaN fails"
  )
  assert(
    numberSchema.safeParse(Infinity).success === false,
    "Number safeParse with Infinity fails"
  )

  // Number validation with min/max
  const minSchema = z.number().min(5)
  assert(
    minSchema.safeParse(10).success === true,
    "Number min validation passes"
  )
  assert(
    minSchema.safeParse(3).success === false,
    "Number min validation fails"
  )

  const maxSchema = z.number().max(100)
  assert(
    maxSchema.safeParse(50).success === true,
    "Number max validation passes"
  )
  assert(
    maxSchema.safeParse(150).success === false,
    "Number max validation fails"
  )

  // Positive/negative validation
  const positiveSchema = z.number().positive()
  assert(
    positiveSchema.safeParse(5).success === true,
    "Positive number validation passes"
  )
  assert(
    positiveSchema.safeParse(-5).success === false,
    "Positive number validation fails with negative"
  )
  assert(
    positiveSchema.safeParse(0).success === false,
    "Positive number validation fails with zero"
  )

  const negativeSchema = z.number().negative()
  assert(
    negativeSchema.safeParse(-5).success === true,
    "Negative number validation passes"
  )
  assert(
    negativeSchema.safeParse(5).success === false,
    "Negative number validation fails with positive"
  )

  // Integer validation
  const intSchema = z.int()
  assert(intSchema.safeParse(42).success === true, "Integer validation passes")
  assert(
    intSchema.safeParse(3.14).success === false,
    "Integer validation fails with float"
  )

  // Chained validations
  const chainedSchema = z.number().min(0).max(100).positive()
  assert(
    chainedSchema.safeParse(50).success === true,
    "Chained number validations pass"
  )
  assert(
    chainedSchema.safeParse(-10).success === false,
    "Chained number validations fail"
  )
}

function testBooleans() {
  const boolSchema = z.boolean()

  assert(boolSchema.parse(true) === true, "Boolean true parsing")
  assert(boolSchema.parse(false) === false, "Boolean false parsing")
  assert(
    boolSchema.safeParse("true").success === false,
    "Boolean safeParse with string fails"
  )
  assert(
    boolSchema.safeParse(1).success === false,
    "Boolean safeParse with number fails"
  )
}

function testLiterals() {
  // Single literal
  const literalSchema = z.literal("hello")
  assert(literalSchema.parse("hello") === "hello", "Literal string parsing")
  assert(
    literalSchema.safeParse("world").success === false,
    "Literal validation fails with wrong value"
  )

  // Multiple literals
  const multiLiteralSchema = z.literal(["red", "green", "blue"])
  assert(
    multiLiteralSchema.parse("red") === "red",
    "Multi-literal parsing passes"
  )
  assert(
    multiLiteralSchema.safeParse("yellow").success === false,
    "Multi-literal validation fails"
  )

  // Number literal
  const numberLiteralSchema = z.literal(42)
  assert(numberLiteralSchema.parse(42) === 42, "Number literal parsing")
  assert(
    numberLiteralSchema.safeParse(43).success === false,
    "Number literal validation fails"
  )

  // Special literals
  const nanSchema = z.nan()
  assert(Number.isNaN(nanSchema.parse(NaN)), "NaN literal parsing")
  assert(
    nanSchema.safeParse(42).success === false,
    "NaN literal validation fails with number"
  )

  const nullSchema = z.null()
  assert(nullSchema.parse(null) === null, "Null literal parsing")
  assert(
    nullSchema.safeParse(undefined).success === false,
    "Null literal validation fails with undefined"
  )

  const undefinedSchema = z.undefined()
  assert(
    undefinedSchema.parse(undefined) === undefined,
    "Undefined literal parsing"
  )
  assert(
    undefinedSchema.safeParse(null).success === false,
    "Undefined literal validation fails with null"
  )

  // Any and unknown
  const anySchema = z.any()
  assert(
    anySchema.parse("anything") === "anything",
    "Any schema accepts strings"
  )
  assert(anySchema.parse(123) === 123, "Any schema accepts numbers")
  assert(anySchema.parse({}) !== undefined, "Any schema accepts objects")

  const unknownSchema = z.unknown()
  assert(
    unknownSchema.parse("anything") === "anything",
    "Unknown schema accepts strings"
  )
  assert(unknownSchema.parse(123) === 123, "Unknown schema accepts numbers")

  // Never schema should always fail
  const neverSchema = z.never()
  assert(
    neverSchema.safeParse("anything").success === false,
    "Never schema always fails"
  )
}

function testEnums() {
  const colorEnum = z.enum(["red", "green", "blue"])

  assert(colorEnum.parse("red") === "red", "Enum parsing with valid value")
  assert(
    colorEnum.parse("green") === "green",
    "Enum parsing with another valid value"
  )
  assert(
    colorEnum.safeParse("yellow").success === false,
    "Enum validation fails with invalid value"
  )
  assert(
    colorEnum.safeParse(123).success === false,
    "Enum validation fails with wrong type"
  )

  const numberEnum = z.enum([1, 2, 3])
  assert(numberEnum.parse(2) === 2, "Number enum parsing")
  assert(
    numberEnum.safeParse(4).success === false,
    "Number enum validation fails"
  )
}

function testArrays() {
  const stringArraySchema = z.array(z.string())

  assert(
    JSON.stringify(stringArraySchema.parse(["a", "b", "c"])) ===
      JSON.stringify(["a", "b", "c"]),
    "String array parsing"
  )
  assert(stringArraySchema.parse([]).length === 0, "Empty array parsing")
  assert(
    stringArraySchema.safeParse(["a", 123]).success === false,
    "Array validation fails with mixed types"
  )
  assert(
    stringArraySchema.safeParse("not array").success === false,
    "Array validation fails with non-array"
  )

  // Array with validation
  const minArraySchema = z.array(z.string()).min(2)
  assert(
    minArraySchema.safeParse(["a", "b", "c"]).success === true,
    "Array min validation passes"
  )
  assert(
    minArraySchema.safeParse(["a"]).success === false,
    "Array min validation fails"
  )

  const maxArraySchema = z.array(z.string()).max(2)
  assert(
    maxArraySchema.safeParse(["a", "b"]).success === true,
    "Array max validation passes"
  )
  assert(
    maxArraySchema.safeParse(["a", "b", "c"]).success === false,
    "Array max validation fails"
  )

  // Nested arrays
  const nestedArraySchema = z.array(z.array(z.number()))
  assert(
    nestedArraySchema.safeParse([
      [1, 2],
      [3, 4],
    ]).success === true,
    "Nested array validation passes"
  )
  assert(
    nestedArraySchema.safeParse([
      [1, "2"],
      [3, 4],
    ]).success === false,
    "Nested array validation fails"
  )

  // Array of objects
  const objectArraySchema = z.array(
    z.object({ name: z.string(), age: z.number() })
  )
  const validData = [
    { name: "John", age: 30 },
    { name: "Jane", age: 25 },
  ]
  assert(
    objectArraySchema.safeParse(validData).success === true,
    "Array of objects validation passes"
  )
}

function testObjects() {
  const userSchema = z.object({
    name: z.string(),
    age: z.number(),
    email: z.string(),
  })

  const validUser = { name: "John", age: 30, email: "john@example.com" }
  assert(
    userSchema.safeParse(validUser).success === true,
    "Object validation passes"
  )

  const invalidUser = { name: "John", age: "30", email: "john@example.com" }
  assert(
    userSchema.safeParse(invalidUser).success === false,
    "Object validation fails with wrong type"
  )

  assert(
    userSchema.safeParse(null).success === false,
    "Object validation fails with null"
  )
  assert(
    userSchema.safeParse([]).success === false,
    "Object validation fails with array"
  )
  assert(
    userSchema.safeParse("string").success === false,
    "Object validation fails with string"
  )

  // Nested objects
  const nestedSchema = z.object({
    user: z.object({
      name: z.string(),
      details: z.object({
        age: z.number(),
      }),
    }),
  })

  const validNested = { user: { name: "John", details: { age: 30 } } }
  assert(
    nestedSchema.safeParse(validNested).success === true,
    "Nested object validation passes"
  )

  // Object with optional fields
  const optionalSchema = z.object({
    name: z.string(),
    age: z.number().optional(),
  })

  assert(
    optionalSchema.safeParse({ name: "John" }).success === true,
    "Object with optional field missing"
  )
  assert(
    optionalSchema.safeParse({ name: "John", age: 30 }).success === true,
    "Object with optional field present"
  )
}

function testOptionalAndNullable() {
  // Optional
  const optionalStringSchema = z.string().optional()
  assert(optionalStringSchema.parse("hello") === "hello", "Optional with value")
  assert(
    optionalStringSchema.parse(undefined) === undefined,
    "Optional with undefined"
  )
  assert(
    optionalStringSchema.safeParse(123).success === false,
    "Optional validation fails with wrong type"
  )

  // Nullable
  const nullableStringSchema = z.string().nullable()
  assert(nullableStringSchema.parse("hello") === "hello", "Nullable with value")
  assert(nullableStringSchema.parse(null) === null, "Nullable with null")
  assert(
    nullableStringSchema.safeParse(123).success === false,
    "Nullable validation fails with wrong type"
  )

  // Both optional and nullable
  const optionalNullableSchema = z.string().optional().nullable()
  assert(
    optionalNullableSchema.parse("hello") === "hello",
    "Optional nullable with value"
  )
  assert(
    optionalNullableSchema.parse(null) === null,
    "Optional nullable with null"
  )
  assert(
    optionalNullableSchema.parse(undefined) === undefined,
    "Optional nullable with undefined"
  )
}

function testTransforms() {
  // Basic transform
  const doubleSchema = z.number().transform(x => x * 2)
  assert(doubleSchema.parse(5) === 10, "Basic number transform")

  // String transform
  const prefixSchema = z.string().transform(s => `Hello, ${s}!`)
  assert(prefixSchema.parse("World") === "Hello, World!", "String transform")

  // Chained transforms
  const chainedTransformSchema = z
    .number()
    .transform(x => x * 2)
    .transform(x => x + 1)
  assert(chainedTransformSchema.parse(5) === 11, "Chained transforms")

  // Transform with validation
  const validatedTransformSchema = z
    .string()
    .min(3)
    .transform(s => s.toUpperCase())
  assert(
    validatedTransformSchema.parse("hello") === "HELLO",
    "Transform with validation passes"
  )
  assert(
    validatedTransformSchema.safeParse("hi").success === false,
    "Transform with validation fails"
  )

  // Transform changing type
  const parseIntSchema = z.string().transform(s => parseInt(s, 10))
  assert(parseIntSchema.parse("123") === 123, "Transform changing type")
}

function testDefaultsAndPrefaults() {
  // Default values
  const defaultStringSchema = z.string().default("default value")
  assert(
    defaultStringSchema.parse(undefined) === "default value",
    "Default value with undefined"
  )
  assert(
    defaultStringSchema.parse("custom") === "custom",
    "Default value with provided value"
  )

  const defaultNumberSchema = z.number().default(42)
  assert(defaultNumberSchema.parse(undefined) === 42, "Default number value")

  // Function defaults
  const functionDefaultSchema = z.string().default(() => "function default")
  assert(
    functionDefaultSchema.parse(undefined) === "function default",
    "Function default value"
  )

  // Prefault values
  const prefaultSchema = z.string().prefault("prefault value")
  assert(
    prefaultSchema.parse(undefined) === "prefault value",
    "Prefault value with undefined"
  )
}

function testComplexNested() {
  // Complex nested schema
  const complexSchema = z.object({
    user: z.object({
      name: z.string().min(2),
      email: z.email(),
      age: z.number().min(0).max(120).optional(),
      preferences: z.object({
        theme: z.enum(["light", "dark"]),
        notifications: z.boolean(),
      }),
    }),
    posts: z
      .array(
        z.object({
          title: z.string().min(1),
          content: z.string(),
          tags: z.array(z.string()).max(5),
          published: z.boolean().default(false),
        })
      )
      .min(0)
      .max(10),
    metadata: z
      .object({
        createdAt: z.string(),
        updatedAt: z.string().optional(),
      })
      .optional(),
  })

  const validComplexData = {
    user: {
      name: "John Doe",
      email: "john@example.com",
      age: 30,
      preferences: {
        theme: "dark",
        notifications: true,
      },
    },
    posts: [
      {
        title: "My First Post",
        content: "Hello world!",
        tags: ["intro", "personal"],
        published: true,
      },
    ],
    metadata: {
      createdAt: "2023-01-01",
    },
  }

  assert(
    complexSchema.safeParse(validComplexData).success === true,
    "Complex nested validation passes"
  )

  // Test with invalid nested data
  const invalidComplexData = {
    user: {
      name: "J", // Too short
      email: "invalid-email",
      preferences: {
        theme: "purple", // Invalid enum
        notifications: true,
      },
    },
    posts: [],
  }

  assert(
    complexSchema.safeParse(invalidComplexData).success === false,
    "Complex nested validation fails with invalid data"
  )
}

function testErrorHandling() {
  // Test error structure
  const schema = z.object({
    name: z.string().min(3),
    age: z.number().positive(),
  })

  try {
    schema.parse({ name: "Jo", age: -5 })
    assert(false, "Error should have been thrown")
  } catch (error) {
    const zodError = error as z.MyZodError
    assert(zodError.name === "MyZodError", "Error has correct name")
    assert(Array.isArray(zodError.issues), "Error has issues array")
    assert(zodError.issues.length > 0, "Error has issues")
  }

  // Test safeParse error structure
  const result = schema.safeParse({ name: "Jo", age: -5 })
  assert(result.success === false, "SafeParse returns success: false")
  if (!result.success) {
    assert(
      result.error.name === "MyZodError",
      "SafeParse error has correct name"
    )
    assert(
      Array.isArray(result.error.issues),
      "SafeParse error has issues array"
    )
  }

  // Test path tracking in nested objects
  const nestedSchema = z.object({
    user: z.object({
      profile: z.object({
        name: z.string().min(3),
      }),
    }),
  })

  const nestedResult = nestedSchema.safeParse({
    user: {
      profile: {
        name: "Jo",
      },
    },
  })

  assert(nestedResult.success === false, "Nested validation fails")
  if (!nestedResult.success) {
    assert(
      nestedResult.error.issues.some(
        (issue: any) => issue.path.length > 0 && issue.path.includes("user")
      ),
      "Error path includes nested keys"
    )
  }
}

function testMultipleErrorsAndFatalBehavior() {
  // Test 1: Multiple non-fatal validation errors should accumulate
  const multiValidationSchema = z.number().min(10).max(50).positive()
  const multiValidationResult = multiValidationSchema.safeParse(-5)

  assert(multiValidationResult.success === false, "Multiple validations fail")
  if (!multiValidationResult.success) {
    const errorCount = multiValidationResult.error.issues.length
    // Should have multiple errors: min(10), positive, but not max since it's positive check fails first
    assert(
      errorCount >= 2,
      `Multiple validation errors collected (got ${errorCount})`
    )
  }

  // Test 2: Fatal errors prevent further validation
  const fatalErrorSchema = z.string().min(5).max(20)
  const fatalResult = fatalErrorSchema.safeParse(123) // number instead of string

  assert(fatalResult.success === false, "Fatal error validation fails")
  if (!fatalResult.success) {
    const fatalErrors = fatalResult.error.issues.filter(
      (issue: any) => issue.fatal
    )
    const nonFatalErrors = fatalResult.error.issues.filter(
      (issue: any) => !issue.fatal
    )

    assert(fatalErrors.length === 1, "Should have exactly one fatal error")
    assert(
      nonFatalErrors.length === 0,
      "Should have no non-fatal errors when fatal error occurs"
    )
  }

  // Test 3: Complex object with multiple field errors
  const complexErrorSchema = z.object({
    name: z.string().min(3).max(10),
    age: z.number().min(18).max(65).positive(),
    email: z.email(),
    score: z.number().min(0).max(100),
  })

  const multiFieldErrorData = {
    name: "Jo", // Too short
    age: -5, // Negative, below min
    email: "invalid-email", // Invalid email format
    score: 150, // Above max
  }

  const multiFieldResult = complexErrorSchema.safeParse(multiFieldErrorData)
  assert(multiFieldResult.success === false, "Multi-field validation fails")
  if (!multiFieldResult.success) {
    const errorCount = multiFieldResult.error.issues.length
    assert(
      errorCount >= 4,
      `Multiple field errors collected (got ${errorCount})`
    )

    // Check that errors have proper paths
    const nameErrors = multiFieldResult.error.issues.filter((issue: any) =>
      issue.path.includes("name")
    )
    const ageErrors = multiFieldResult.error.issues.filter((issue: any) =>
      issue.path.includes("age")
    )
    const emailErrors = multiFieldResult.error.issues.filter((issue: any) =>
      issue.path.includes("email")
    )
    const scoreErrors = multiFieldResult.error.issues.filter((issue: any) =>
      issue.path.includes("score")
    )

    assert(nameErrors.length > 0, "Name field has validation errors")
    assert(ageErrors.length > 0, "Age field has validation errors")
    assert(emailErrors.length > 0, "Email field has validation errors")
    assert(scoreErrors.length > 0, "Score field has validation errors")
  }

  // Test 4: Array with multiple element errors
  const arrayErrorSchema = z
    .array(
      z.object({
        id: z.number().positive(),
        value: z.string().min(2),
      })
    )
    .min(2)
    .max(5)

  const arrayErrorData = [
    { id: -1, value: "a" }, // id negative, value too short
    { id: 0, value: "" }, // id not positive, value too short
    { id: "not-number", value: "ok" }, // id wrong type (fatal)
  ]

  const arrayResult = arrayErrorSchema.safeParse(arrayErrorData)
  assert(arrayResult.success === false, "Array validation fails")
  if (!arrayResult.success) {
    const errorCount = arrayResult.error.issues.length
    assert(
      errorCount >= 3,
      `Array element errors collected (got ${errorCount})`
    )

    // Check for path structure in array errors
    const hasArrayPaths = arrayResult.error.issues.some(
      (issue: any) =>
        Array.isArray(issue.path) &&
        issue.path.some((p: any) => typeof p === "number")
    )
    assert(hasArrayPaths, "Array errors include element indices in paths")
  }

  // Test 5: Deeply nested object with cascading errors
  const deepNestedSchema = z.object({
    level1: z.object({
      level2: z.object({
        level3: z.object({
          value: z.string().min(5),
          count: z.number().positive(),
        }),
        items: z.array(z.string().min(3)).max(3),
      }),
    }),
  })

  const deepNestedErrorData = {
    level1: {
      level2: {
        level3: {
          value: "abc", // Too short
          count: -10, // Negative
        },
        items: ["a", "ab", "abc", "abcd"], // First two too short, array too long
      },
    },
  }

  const deepResult = deepNestedSchema.safeParse(deepNestedErrorData)
  assert(deepResult.success === false, "Deep nested validation fails")
  if (!deepResult.success) {
    const errorCount = deepResult.error.issues.length
    assert(errorCount >= 4, `Deep nested errors collected (got ${errorCount})`)

    // Check that paths reflect the nesting structure
    const deepPaths = deepResult.error.issues.filter(
      (issue: any) =>
        issue.path.includes("level1") && issue.path.includes("level2")
    )
    assert(
      deepPaths.length > 0,
      "Deep nested errors include full path structure"
    )
  }

  // Test 6: Mixed fatal and non-fatal errors in objects
  const mixedErrorSchema = z.object({
    validField: z.string(),
    invalidTypeField: z.string().min(5), // Will be fatal if wrong type
    validationField: z.number().min(10).max(50), // Non-fatal validations
  })

  const mixedErrorData = {
    validField: "ok",
    invalidTypeField: 123, // Wrong type (fatal)
    validationField: 5, // Below minimum (non-fatal if field is valid type)
  }

  const mixedResult = mixedErrorSchema.safeParse(mixedErrorData)
  assert(mixedResult.success === false, "Mixed error validation fails")
  if (!mixedResult.success) {
    const fatalErrors = mixedResult.error.issues.filter(
      (issue: any) => issue.fatal
    )
    const nonFatalErrors = mixedResult.error.issues.filter(
      (issue: any) => !issue.fatal
    )

    assert(fatalErrors.length > 0, "Should have fatal errors")
    assert(nonFatalErrors.length > 0, "Should have non-fatal errors")
  }

  // Test 7: String with multiple chained validations
  const chainedStringSchema = z.string().min(5).max(15)

  // Test string too short
  const tooShortResult = chainedStringSchema.safeParse("abc")
  assert(tooShortResult.success === false, "Too short string fails")
  if (!tooShortResult.success) {
    assert(
      tooShortResult.error.issues.length === 1,
      "Only min validation error for short string"
    )
  }

  // Test string too long
  const tooLongResult = chainedStringSchema.safeParse(
    "this string is way too long for the validation"
  )
  assert(tooLongResult.success === false, "Too long string fails")
  if (!tooLongResult.success) {
    assert(
      tooLongResult.error.issues.length === 1,
      "Only max validation error for long string"
    )
  }

  // Test wrong type (fatal)
  const wrongTypeResult = chainedStringSchema.safeParse(123)
  assert(wrongTypeResult.success === false, "Wrong type fails")
  if (!wrongTypeResult.success) {
    const fatalErrors = wrongTypeResult.error.issues.filter(
      (issue: any) => issue.fatal
    )
    assert(
      fatalErrors.length === 1,
      "Fatal type error prevents length validations"
    )
    assert(
      wrongTypeResult.error.issues.length === 1,
      "Only fatal error, no length validations"
    )
  }

  // Test 8: Parent and child non-fatal errors should both be tracked
  const parentChildErrorSchema = z.array(z.string().min(3).max(8)).min(2).max(4)

  const parentChildErrorData = [
    "ab", // Too short (child error)
    "valid", // Valid
    "this is way too long", // Too long (child error)
  ] // Array has 3 elements, within min(2) max(4) range, so no parent errors

  const parentChildResult =
    parentChildErrorSchema.safeParse(parentChildErrorData)
  assert(parentChildResult.success === false, "Parent-child validation fails")
  if (!parentChildResult.success) {
    const childErrors = parentChildResult.error.issues.filter(
      (issue: any) => typeof issue.path[0] === "number" // Child errors have numeric path indices
    )
    const parentErrors = parentChildResult.error.issues.filter(
      (issue: any) => issue.path.length === 0 // Parent errors have empty path
    )

    assert(
      childErrors.length === 2,
      `Should have 2 child string validation errors (got ${childErrors.length})`
    )
    assert(
      parentErrors.length === 0,
      `Should have 0 parent array validation errors (got ${parentErrors.length})`
    )
  }

  // Test case with both parent and child errors
  const bothErrorData = [
    "ab", // Too short (child error)
    "this is way too long", // Too long (child error)
    "sh", // Too short (child error)
    "another very long string that exceeds limit", // Too long (child error)
    "valid1", // Valid
    "valid2", // Valid
  ] // Array has 6 elements, exceeds max(4), so parent error too

  const bothErrorResult = parentChildErrorSchema.safeParse(bothErrorData)
  assert(
    bothErrorResult.success === false,
    "Both parent and child validation fails"
  )
  if (!bothErrorResult.success) {
    const childErrors = bothErrorResult.error.issues.filter(
      (issue: any) => typeof issue.path[0] === "number"
    )
    const parentErrors = bothErrorResult.error.issues.filter(
      (issue: any) => issue.path.length === 0
    )

    assert(
      childErrors.length === 4,
      `Should have 4 child string validation errors (got ${childErrors.length})`
    )
    assert(
      parentErrors.length === 1,
      `Should have 1 parent array validation error (got ${parentErrors.length})`
    )
  }

  // Test case with nested objects having both parent and child validation errors
  const nestedParentChildSchema = z.object({
    metadata: z.object({
      tags: z.array(z.string().min(2)).min(1).max(3), // Array with validation + string validation
      count: z.number().min(1).max(100), // Number validation
    }),
  })

  const nestedErrorData = {
    metadata: {
      tags: ["a", "valid", "b", "another"], // 2 child errors (too short), 1 parent error (too many)
      count: 150, // Parent object field error
    },
  }

  const nestedResult = nestedParentChildSchema.safeParse(nestedErrorData)
  assert(nestedResult.success === false, "Nested parent-child validation fails")
  if (!nestedResult.success) {
    const tagChildErrors = nestedResult.error.issues.filter(
      (issue: any) =>
        issue.path.includes("tags") &&
        typeof issue.path[issue.path.length - 1] === "number"
    )
    const tagParentErrors = nestedResult.error.issues.filter(
      (issue: any) =>
        issue.path.includes("tags") &&
        issue.path[issue.path.length - 1] === "tags"
    )
    const countErrors = nestedResult.error.issues.filter((issue: any) =>
      issue.path.includes("count")
    )

    assert(
      tagChildErrors.length === 2,
      `Should have 2 tag child errors (got ${tagChildErrors.length})`
    )
    assert(
      tagParentErrors.length === 1,
      `Should have 1 tag parent error (got ${tagParentErrors.length})`
    )
    assert(
      countErrors.length === 1,
      `Should have 1 count error (got ${countErrors.length})`
    )

    const totalErrors =
      tagChildErrors.length + tagParentErrors.length + countErrors.length
  }
}
