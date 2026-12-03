// @vitest-environment node
import { expect, test } from "vitest"
import { parseGs1 } from "./parse"

const expected = [
  { ai: "01", title: "GTIN", value: "09521234543213" },
  { ai: "10", title: "BATCH/LOT", value: "LOT-204B" },
  { ai: "17", title: "USE BY or EXPIRY", value: "271231" },
]

test.each([
  "(01)09521234543213(10)LOT-204B(17)271231",
  "(01) 09521234543213 \r\n (10) LOT-204B\n(17)\t271231",
  "]d2010952123454321310LOT-204B\u001d17271231",
  "]C1010952123454321310LOT-204B{GS}17271231",
  "010952123454321310LOT-204B{GS}17271231",
  "^010952123454321310LOT-204B^17271231",
  " HTTPS://id.gs1.org/01/09521234543213/10/LOT-204B?17=271231 ",
])("extracts the same fields from %s", async (input) => {
  await expect(parseGs1(input)).resolves.toEqual(expected)
})

test("preserves leading zeros and literal parentheses in field values", async () => {
  await expect(
    parseGs1("(01)09521234543213(21)00042(99)ABC\\(15)")
  ).resolves.toEqual([
    expected[0],
    { ai: "21", title: "SERIAL", value: "00042" },
    { ai: "99", title: "INTERNAL", value: "ABC(15)" },
  ])
})

test("returns the official field title for less common AIs", async () => {
  await expect(parseGs1("(3102)001234")).resolves.toEqual([
    { ai: "3102", title: "NET WEIGHT (kg)", value: "001234" },
  ])
})

test("treats a standalone batch as an inspectable field", async () => {
  await expect(parseGs1("(10)LOT-204B")).resolves.toEqual([expected[1]])
})

test("preserves the raw variable-length field when a separator was omitted", async () => {
  await expect(parseGs1("010952123454321310LOT-204B17271231")).resolves.toEqual(
    [expected[0], { ...expected[1], value: "LOT-204B17271231" }]
  )
})

test.each([
  "",
  "(01)09521234543210",
  "(01)0952 1234543213",
  "(01)09521234543213(17)271331",
  "https://example.org/not-gs1",
  "]C0ordinary Code128",
  "]Q1ordinary QR data",
])("rejects invalid or non-GS1 input %s", async (input) => {
  await expect(parseGs1(input)).resolves.toBeNull()
})
