import { expect, test } from "vitest"
import { convert } from "./core/hours"

test("preserves row positions, signed adjustments and elapsed hours", () => {
  expect(convert("7:30\r\n7.25\r\n\r\n27:15\r\n-0:30\n0", "en", 4)).toEqual({
    decimal: "7.5\n7.25\n\n27.25\n-0.5\n0",
    time: "7:30:00\n7:15:00\n\n27:15:00\n-0:30:00\n0:00:00",
  })
})
test("rounds the original values independently without negative zero", () => {
  const r = convert("0:01\n-0:00:01\n1.99999\n-0.00125\n1.005", "en", 2)
  expect(r.decimal).toBe("0.02\n0\n2\n0\n1.01")
  expect(r.time).toBe("0:01:00\n-0:00:01\n2:00:00\n-0:00:05\n1:00:18")
  expect(convert("-0.00001", "en", 4).time).toBe("0:00:00")
})
test("accepts local decimal marks and numeral systems", () => {
  expect(convert("７，２５\n−０：３０", "de", 4).decimal).toBe("7,25\n-0,5")
  expect(convert("١:٣٠\n۲:۰۰\n३:१५\n๔:๐๐", "ar", 4).time).toBe(
    "1:30:00\n2:00:00\n3:15:00\n4:00:00"
  )
})
test("reports the first invalid row and checks limits", () => {
  for (const x of ["0:60", "8:01:60", "1e3", "3:5", "x", "1".repeat(33)])
    expect(convert("0\n\n" + x, "en", 4)).toEqual({ error: "invalid", line: 3 })
  expect(convert("0\n".repeat(500), "en", 4).error).toBeUndefined()
  expect(convert("0\n".repeat(501), "en", 4).error).toBe("limit")
  expect(convert("0".repeat(20001), "en", 4).error).toBe("limit")
  expect(convert("0\n", "en", 4).decimal).toBe("0\n")
})
