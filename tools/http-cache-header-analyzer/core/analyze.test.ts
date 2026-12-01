import { expect, test, vi } from "vitest"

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

test("rejects non-HTTP dates and calendar overflow", () => {
  expect(
    analyzeHeaders(`Date: ${DATE}\nExpires: 2027`)?.browser.freshness?.seconds
  ).toBe(0)
  expect(
    analyzeHeaders(`Date: 0\nExpires: ${EXPIRES}`)?.browser.freshness?.seconds
  ).toBeNull()
  expect(
    analyzeHeaders(
      "Date: Sat, 28 Feb 2026 10:00:00 GMT\nExpires: Mon, 30 Feb 2026 10:00:00 GMT"
    )?.browser.freshness?.seconds
  ).toBe(0)
})

test("reads both legacy HTTP date forms in GMT", () => {
  vi.useFakeTimers()
  try {
    vi.setSystemTime(new Date("2026-12-01T10:00:00Z"))
    const result = analyzeHeaders(
      "Date: Sun Nov  6 08:49:37 1994\nExpires: Sunday, 06-Nov-94 08:59:37 GMT"
    )
    expect(result?.browser.freshness?.seconds).toBe(600)
  } finally {
    vi.useRealTimers()
  }
})

test("does not interpret text inside an unterminated quoted extension as policy", () => {
  const result = analyzeHeaders(
    'Cache-Control: max-age=60, example="broken, max-age=3600, no-store'
  )
  expect(result?.browser.decision).toBe("candidate")
  expect(result?.browser.freshness?.seconds).toBe(60)
  expect(
    analyzeHeaders(
      'Cache-Control: example="broken, no-store' + String.fromCharCode(92)
    )?.browser.decision
  ).toBe("candidate")
})

test("accepts HTTP dates with lowercase names and timezone", () => {
  const result = analyzeHeaders(
    `Date: ${DATE.toLowerCase()}\nExpires: ${EXPIRES.toLowerCase()}`
  )
  expect(result?.browser.freshness?.seconds).toBe(600)
})
