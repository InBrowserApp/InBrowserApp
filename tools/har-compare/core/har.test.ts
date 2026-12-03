import { describe, expect, it } from "vitest"
import { compareHar, parseHar, type Request } from "./har"

const url = "https://example.com/items?limit=24"

function archive(entries: unknown) {
  return JSON.stringify({ log: { entries } })
}

function request(overrides: Partial<Request> = {}): Request {
  return {
    method: "GET",
    url,
    duration: 10,
    transfer: 100,
    status: 200,
    ...overrides,
  }
}

describe("parseHar", () => {
  it("uses the reported transfer size, including zero, and ignores bodies", () => {
    expect(
      parseHar(
        `\uFEFF${archive([
          {
            request: { method: "GET", url },
            time: 0,
            response: {
              status: 304,
              _transferSize: 0,
              headersSize: 100,
              bodySize: 200,
              content: { size: 500, text: "ignored" },
            },
          },
        ])}`
      )
    ).toEqual([request({ duration: 0, transfer: 0, status: 304 })])
  })

  it("sums recorded headers and body sizes and preserves unknown metrics", () => {
    expect(
      parseHar(
        archive([
          {
            request: { method: "GET", url },
            time: 1e308,
            response: {
              status: 200,
              _transferSize: -1,
              headersSize: 10,
              bodySize: 20,
            },
          },
          {
            request: { method: "GET", url },
            time: -1,
            response: { headersSize: -1, bodySize: 10 },
          },
          {
            request: { method: "GET", url },
            time: "12",
            response: { headersSize: 10, bodySize: -1, content: { size: 42 } },
          },
          { request: { method: "POST", url } },
        ])
      )
    ).toEqual([
      request({ duration: 1e308, transfer: 30 }),
      request({ duration: null, transfer: null, status: null }),
      request({ duration: null, transfer: null, status: null }),
      request({ method: "POST", duration: null, transfer: null, status: null }),
    ])
    expect(
      parseHar(
        archive([{ request: { method: "GET", url }, time: 900 }]).replace(
          "900",
          "1e999"
        )
      )[0]?.duration
    ).toBeNull()
  })

  it("uses the transferred bodySize from the Firefox HAR exporter", () => {
    const entry = {
      request: { method: "GET", url },
      response: { headersSize: 200, bodySize: 1000 },
    }
    const firefoxHar = JSON.stringify({
      log: { creator: { name: "Firefox" }, entries: [entry] },
    })
    expect(parseHar(firefoxHar)[0]?.transfer).toBe(1000)
    expect(parseHar(archive([entry]))[0]?.transfer).toBe(1200)
  })

  it("accepts a valid empty capture and rejects malformed captures", () => {
    expect(parseHar(archive([]))).toEqual([])
    expect(() => parseHar("{")).toThrow(SyntaxError)
    for (const input of [
      "null",
      "[]",
      "5",
      "{}",
      archive({}),
      archive([null]),
      archive([{ request: { method: "", url } }]),
      archive([{ request: { method: "GET" } }]),
      archive([{ request: { method: "GET", url: "" } }]),
    ]) {
      expect(() => parseHar(input)).toThrow(/Missing HAR/)
    }
  })
})

describe("compareHar", () => {
  it("uses exact URL and method and pairs repeated requests in capture order", () => {
    const first = request({ duration: 10 })
    const second = request({ duration: 20 })
    const extra = request({ duration: 30 })
    const post = request({ method: "POST" })
    const queryChange = request({ url: "https://example.com/items?limit=36" })
    const firstAfter = request({ duration: 13, transfer: 200 })
    const secondAfter = request({ duration: 19, transfer: 120 })
    const newMethod = request({ method: "PUT" })
    expect(
      compareHar(
        [first, post, second, extra],
        [newMethod, firstAfter, queryChange, secondAfter]
      )
    ).toMatchObject([
      {
        before: first,
        after: firstAfter,
        kind: "changed",
        duration: 3,
        transfer: 100,
      },
      { before: post, kind: "removed", duration: null, transfer: null },
      {
        before: second,
        after: secondAfter,
        kind: "changed",
        duration: -1,
        transfer: 20,
      },
      { before: extra, kind: "removed" },
      { after: newMethod, kind: "added", duration: null, transfer: null },
      { after: queryChange, kind: "added" },
    ])
    expect(compareHar([first], [first, first])).toMatchObject([
      { kind: "unchanged" },
      { kind: "added" },
    ])
  })

  it("tracks status changes and missing values separately from zero", () => {
    const unchanged = request()
    const withoutTiming = request({ duration: null, transfer: 0 })
    const withoutSize = request({ duration: 0, transfer: null })
    const statusChange = request({ status: 500 })
    expect(
      compareHar(
        [unchanged, withoutTiming, unchanged],
        [statusChange, withoutSize, unchanged]
      )
    ).toMatchObject([
      { kind: "changed", duration: 0, transfer: 0 },
      { kind: "changed", duration: null, transfer: null },
      { kind: "unchanged", duration: 0, transfer: 0 },
    ])
    expect(compareHar([unchanged], [request({ transfer: 101 })])[0]?.kind).toBe(
      "changed"
    )
    expect(compareHar([], [])).toEqual([])
  })
})
