import { expect, it } from "vitest"
import { checkPhone } from "./phone"

it("uses the region for domestic input and accepts a different international region", () => {
  expect(checkPhone("020 7946 0958").error).toBe("missing")
  const uk = checkPhone("020 7946 0958", "GB").result
  expect(uk).toMatchObject({
    country: "GB",
    prefix: "+44",
    e164: "+442079460958",
    international: "+44 20 7946 0958",
    national: "020 7946 0958",
    link: "tel:+442079460958",
  })
  expect(checkPhone("+44 20 7946 0958", "US").result).toEqual(uk)
  expect(checkPhone("+1 902 555 0148").result?.country).toBe("CA")
  expect(checkPhone("+80012345678").result?.country).toBeUndefined()
  expect(checkPhone("+80012345678").result?.prefix).toBe("+800")
})
it("keeps significant Italian zeros and refuses to silently discard international digits", () => {
  expect(checkPhone("06 6982", "IT").result?.e164).toBe("+39066982")
  expect(checkPhone("+1 1 202 555 0148").error).toBe("long")
  expect(checkPhone("+44 020 7946 0958").error).toBe("long")
  expect(checkPhone("+49301222222222222").result).toMatchObject({
    e164: undefined,
    prefix: "+49",
  })
})
it("preserves extensions outside the base number and normalizes local digits", () => {
  const us = checkPhone("＋１ ٢٠٢ ۵۵۵ ०१४८ ext. ๐๓").result
  expect(us).toMatchObject({
    extension: "03",
    e164: "+12025550148",
    national: "(202) 555-0148",
    link: "tel:+12025550148;ext=03",
  })
  expect(checkPhone(us!.link).result).toEqual(us)
  expect(checkPhone("+12025550148 x03").result).toEqual(us)
})
it("distinguishes unrecognized ranges and invalid lengths from malformed input", () => {
  expect(checkPhone("  ")).toEqual({})
  for (const s of [
    "call +12025550148",
    "+12025550148,3",
    "+12025550148\n+442079460958",
    "++12025550148",
    "+12025550148 ext.",
    "+...",
  ])
    expect(checkPhone(s).error).toBe("syntax")
  expect(checkPhone("+999123456").error).toBe("country")
  expect(checkPhone("+4412").error).toBe("short")
  expect(checkPhone("+4411111111").error).toBe("length")
  expect(checkPhone("1".repeat(251)).error).toBe("long")
  expect(checkPhone("+11234567890").error).toBe("pattern")
})

it("round-trips domestic and regional direct dialing without dropping repeated prefixes", () => {
  expect(checkPhone("1 1 202 555 0148", "US").error).toBe("long")
  expect(checkPhone("011 44 020 7946 0958", "US").error).toBe("long")
  expect(checkPhone("00 1 1 202 555 0148", "GB").error).toBe("long")
  expect(checkPhone("011 44 20 7946 0958", "US").result?.e164).toBe(
    "+442079460958"
  )
  expect(checkPhone("1 202 555 0148", "US").result?.e164).toBe("+12025550148")
  expect(checkPhone("2025550148", "US").result?.e164).toBe("+12025550148")
  expect(checkPhone("+80012345678").result?.national).toBeUndefined()
})

it("handles carrier-specific dialing prefixes without accepting a second trunk zero", () => {
  expect(checkPhone("0021442079460958", "BR").result?.e164).toBe(
    "+442079460958"
  )
  expect(checkPhone("00214402079460958", "BR").error).toBe("long")
})

it("recognizes alternate access codes and national carrier selection", () => {
  expect(checkPhone("001 44 20 7946 0958", "HK").result?.e164).toBe(
    "+442079460958"
  )
  expect(checkPhone("0018 44 20 7946 0958", "AU").result?.e164).toBe(
    "+442079460958"
  )
  expect(checkPhone("0 21 11 96123 4567", "BR").result?.e164).toBe(
    "+5511961234567"
  )
})

it("does not allow a domestic carrier code after an international prefix", () => {
  expect(checkPhone("011 55 0 21 11 96123 4567", "US").error).toBe("long")
  expect(checkPhone("00 55 0 21 11 96123 4567", "GB").error).toBe("long")
  expect(checkPhone("55 0 21 11 96123 4567", "BR").error).toBe("long")
})
