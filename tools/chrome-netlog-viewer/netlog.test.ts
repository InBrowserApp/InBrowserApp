import { describe, expect, it } from "vitest"
import sample from "./assets/example.json?raw"
import { readNetLog, sourceEvents } from "./netlog"

const constants = {
  logEventTypes: { URL_REQUEST_START_JOB: 1 },
  logSourceType: { URL_REQUEST: 1 },
  logEventPhase: { PHASE_BEGIN: 1, PHASE_END: 2 },
}

function request(index: number, params?: unknown) {
  return {
    type: 1,
    source: { id: 1, type: 1 },
    phase: index === 0 ? 1 : 2,
    time: String(100 + index),
    params,
  }
}

describe("Chrome NetLog", () => {
  it("identifies DNS, connection and HTTP failures in the example", () => {
    const log = readNetLog(JSON.parse(sample))
    const lookup = (id: string) =>
      log.sources.find((source) => source.id === id)
    expect(lookup("16")).toMatchObject({
      categories: ["dns"],
      failures: [{ label: "ERR_NAME_NOT_RESOLVED (-105)", index: 1 }],
      target: "missing.example.test",
    })
    expect(lookup("18")).toMatchObject({
      categories: ["connection"],
      failures: [{ label: "ERR_CONNECTION_REFUSED (-102)", index: 1 }],
      target: "198.51.100.18:443",
    })
    expect(lookup("14")?.failures).toEqual([{ label: "HTTP 503", index: 1 }])
    expect(sourceEvents(log, "15:URL_REQUEST", 0)).toContainEqual(
      expect.objectContaining({ related: "16:DNS_TRANSACTION" })
    )
  })

  it("uses the export's dictionaries and preserves relative timing", () => {
    const log = readNetLog({
      constants,
      events: [request(0), request(12, { net_error: -105 })],
    })
    expect(sourceEvents(log, "1:URL_REQUEST", 0)).toMatchObject([
      { time: 0, type: "URL_REQUEST_START_JOB", phase: "begin", failure: null },
      {
        time: 12,
        type: "URL_REQUEST_START_JOB",
        phase: "end",
        failure: "-105",
      },
    ])
  })

  it("paginates source events and bounds displayed parameters", () => {
    const rows = Array.from({ length: 26 }, (_, index) =>
      request(index, {
        net_error: -1,
        payload: "a".repeat(index === 25 ? 12_000 : 0),
      })
    )
    const log = readNetLog({ constants, events: rows })
    expect(log.sources[0]?.failures).toEqual([])
    expect(sourceEvents(log, "1:URL_REQUEST", 0)).toHaveLength(25)
    const next = sourceEvents(log, "1:URL_REQUEST", 1)
    expect(next).toHaveLength(1)
    expect(next[0]?.parameters).toHaveLength(8000)
    expect(next[0]?.truncated).toBe(true)
  })

  it("rejects unrelated JSON and accepts an empty NetLog export", () => {
    expect(() => readNetLog({ events: [] })).toThrow("Invalid NetLog")
    expect(readNetLog({ constants, events: [] }).sources).toEqual([])
  })

  it("preserves Chromium's signed source IDs and all observed failure labels", () => {
    const dependency = { id: -2147483645, type: 1 }
    const log = readNetLog({
      constants,
      events: [
        request(0, { source_dependency: dependency }),
        {
          ...request(1, {
            group_id: "http://missing.example.test <private context>",
            net_error: -102,
          }),
          source: dependency,
        },
        { ...request(2, { net_error: -105 }), source: dependency },
      ],
    })
    expect(log.sources[1]).toMatchObject({
      id: "-2147483645",
      targets: ["http://missing.example.test"],
      failures: [
        { label: "-102", index: 0 },
        { label: "-105", index: 1 },
      ],
    })
    expect(sourceEvents(log, "1:URL_REQUEST", 0)[0]?.related).toBe(
      "-2147483645:URL_REQUEST"
    )
  })
})
