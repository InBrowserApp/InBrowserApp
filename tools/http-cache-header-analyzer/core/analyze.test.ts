import { expect, test } from "vitest"

import { analyzeHeaders } from "./analyze"

const DATE = "Tue, 01 Dec 2026 10:00:00 GMT"
const EXPIRES = "Tue, 01 Dec 2026 10:10:00 GMT"

test("uses the last response and applies separate browser and shared lifetimes", () => {
  const result = analyzeHeaders(
    `HTTP/1.1 301 Moved Permanently\r\nCache-Control: no-store\r\n\r\nHTTP/2 200\r\ncache-control: max-age=300\r\nCACHE-CONTROL: s-maxage="3600"\r\nDate: ${DATE}\r\nExpires: ${EXPIRES}\r\nAge: 120\r\nETag: "v3"\r\nVary: Accept-Encoding\r\n\r\nCache-Control: no-store`
  )
  expect(result?.browser).toEqual({
    decision: "candidate",
    freshness: { source: "max-age", seconds: 300 },
  })
  expect(result?.shared).toEqual({
    decision: "candidate",
    freshness: { source: "s-maxage", seconds: 3600 },
  })
  expect(result?.fields).toContainEqual({ name: "ETag", values: ['"v3"'] })
  expect(result?.fields[0]).toEqual({
    name: "Cache-Control",
    values: ["max-age=300", 's-maxage="3600"'],
  })
})

test("distinguishes private storage from required validation", () => {
  const result = analyzeHeaders(
    'Cache-Control: private, no-cache, max-age=0, extension="a, no-store, b=\\\"c"\nLast-Modified: ' +
      DATE
  )
  expect(result?.browser).toEqual({
    decision: "revalidate",
    freshness: { source: "max-age", seconds: 0 },
  })
  expect(result?.shared.decision).toBe("noStore")
  expect(result?.privateResponse).toBe(true)
})

test("honors Vary star and gives no-store precedence", () => {
  expect(
    analyzeHeaders("Vary: Accept-Encoding, *\nCache-Control: no-cache")?.browser
      .decision
  ).toBe("varyAll")
  expect(
    analyzeHeaders("Vary: *\nCache-Control: no-store")?.browser.decision
  ).toBe("noStore")
})

test.each([
  ["Expires: 0", 0],
  ["Expires: invalid", 0],
  [`Expires: ${EXPIRES}\nDate: ${DATE}`, 600],
  [`Expires: ${DATE}\nDate: ${EXPIRES}`, 0],
  [`Expires: ${EXPIRES}`, null],
  [`Expires: ${EXPIRES}\nDate: invalid`, null],
  [`Expires: ${EXPIRES}\nExpires: ${DATE}`, null],
])("interprets the Expires fallback in %s", (input, seconds) => {
  const result = analyzeHeaders(input)
  expect(result?.browser.freshness).toEqual({ source: "Expires", seconds })
  expect(result?.shared.freshness).toEqual(result?.browser.freshness)
})

test("does not use Expires for a present but invalid age directive", () => {
  const result = analyzeHeaders(
    `Cache-Control: max-age=300, max-age=600, s-maxage=60\nExpires: ${EXPIRES}\nDate: ${DATE}`
  )
  expect(result?.browser.freshness?.seconds).toBeNull()
  expect(result?.shared.freshness?.seconds).toBe(60)
  expect(result?.invalid).toBe(true)

  const badShared = analyzeHeaders("Cache-Control: max-age=300, s-maxage=-2")
  expect(badShared?.shared.freshness?.seconds).toBeNull()
  expect(badShared?.invalid).toBe(true)
})

test("handles very large age values and responses without explicit caching rules", () => {
  expect(
    analyzeHeaders("Cache-Control: max-age=9999999999999999999999")?.browser
      .freshness?.seconds
  ).toBe(2147483648)
  const result = analyzeHeaders("not a header\nContent-Type: text/plain")
  expect(result?.fields).toEqual([])
  expect(result?.browser).toEqual({
    decision: "candidate",
    freshness: undefined,
  })
  expect(analyzeHeaders("not a header")).toBeUndefined()
  expect(
    analyzeHeaders("HTTP/2 200\n\nCache-Control: max-age=42")
  ).toBeUndefined()
})
