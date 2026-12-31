import { afterEach, test, vi, expect } from "vitest"
import {
  render,
  screen,
  fireEvent,
  cleanup,
  waitFor,
} from "@testing-library/react"
import { parse, report, type Result } from "./core/stats"
import { example } from "./example"
import Client from "./client"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const header = example.split("\n")[0]!
const row = (type: string) =>
  '7,"22 sept 2024, 18:00:01","Trip, part\n2",' +
  type +
  ',,2000,"9,99",,,,,,,,,2000,123.5,5001.12,,,12.5'
test("aggregates by exported year and type and reads raw units after duplicate translated columns", () => {
  const data = parse(
    "\uFEFF" +
      header
        .replaceAll("Distance", "Distancia")
        .replaceAll("Elapsed Time", "Tiempo transcurrido") +
      "\n" +
      row("Carrera") +
      "\n" +
      row("Carrera").replace("5001.12", '"5001,12"')
  )
  if (typeof data === "string") throw Error(data)
  expect(report(data, "2024", "Carrera").total).toEqual({
    count: 2,
    distanceMm: 10_002_240,
    movingMs: 247000,
    gainMm: 25000,
    withDistance: 2,
    withGain: 2,
    withTime: 2,
  })
  const sample = parse(example)
  if (typeof sample === "string") throw Error(sample)
  const rides = report(sample, "", "Ride")
  expect(rides.total.distanceMm).toBe(50_000_000)
  expect(rides.byYear.map(([y]) => y)).toEqual(["2025", "2024"])
  expect(report(sample, "2025", "").bySport).toHaveLength(2)
})
test("skips malformed identities and keeps missing data separate from zero", () => {
  const r = row("Ride")
  const data = parse(
    [
      header,
      r.replace("2024", ""),
      row(""),
      r.replace(/^7/, "invalid"),
      r.replace("123.5,5001.12,,,12.5", ",9999999999,,,0"),
    ].join("\n")
  )
  if (typeof data === "string") throw Error(data)
  expect(data.skipped).toBe(3)
  expect(report(data, "", "").total).toMatchObject({
    count: 1,
    withTime: 0,
    withDistance: 0,
    withGain: 1,
    gainMm: 0,
  })
})
test("rejects ambiguous columns, malformed CSV and excessive input", () => {
  for (const s of [
    "",
    "no,fields",
    header.replace("Distance", "Miles"),
    header + ",Distance",
    header + '\n"unclosed',
    header + "\nx",
    header.replace("Activity Gear", "Elapsed Time"),
  ])
    expect(parse(s)).toBe("invalid")
  expect(parse(header)).toBe("empty")
  expect(
    parse(
      [header, ...Array.from({ length: 501 }, (_, i) => row(String(i)))].join(
        "\n"
      )
    )
  ).toBe("limit")
  expect(parse(header + "\n" + row("a".repeat(129)))).toBe("limit")
  expect(parse(header + "\n" + (",".repeat(20) + "\n").repeat(100001))).toBe(
    "limit"
  )
})
test("filters, resets incompatible selections, copies and replaces a result", async () => {
  vi.stubGlobal(
    "Worker",
    class {
      onmessage!: (e: MessageEvent<Result>) => void
      async postMessage(f: File) {
        this.onmessage(
          new MessageEvent("message", { data: parse(await f.text()) })
        )
      }
      terminate() {}
    }
  )
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  const { container } = render(<Client lang="en" messages={m} />)
  fireEvent.click(screen.getByText(m.example))
  await screen.findByText("68 km")
  const [year, sport, units] = screen.getAllByRole("combobox")
  const select = (el: HTMLElement, value: string) =>
    fireEvent.change(el, { target: { value } })
  select(sport!, "Walk")
  select(year!, "2025")
  screen.getByText("25 km")
  select(units!, "imperial")
  screen.getByText("15.53 mi")
  select(sport!, "Run")
  screen.getByText("3.11 mi")
  select(year!, "")
  fireEvent.click(screen.getByText(m.copy))
  await waitFor(() =>
    expect(writeText).toHaveBeenCalledWith(expect.stringContaining("Run"))
  )
  select(year!, "2025")
  select(sport!, "")
  fireEvent.click(screen.getByText(m.copy))
  await waitFor(() =>
    expect(writeText).toHaveBeenCalledWith(expect.stringContaining("01:30:00"))
  )
  const load = (s: string) =>
    fireEvent.change(container.querySelector("input")!, {
      target: { files: [new File([s], "activities.csv")] },
    })
  load(
    [header, row(""), row("Walk").replace("123.5,5001.12,,,12.5", ",,,,")].join(
      "\n"
    )
  )
  await screen.findByText(m.partial)
  expect(screen.getAllByText("—")).toHaveLength(3)
  load(
    [
      header,
      row("Walk"),
      row("Walk").replace("123.5,5001.12,,,12.5", ",,,,"),
    ].join("\n")
  )
  await screen.findByText("5 km (1/2)")
  load("bad")
  await screen.findByText(m.invalid)
  expect(screen.queryByText(m.copy)).toBeNull()
  fireEvent.click(screen.getByText(m.clear))
  expect(document.activeElement?.textContent).toContain(m.chooseFile)
})

test("allows clearing an error when the worker cannot start", () => {
  vi.stubGlobal("Worker", undefined)
  render(<Client lang="en" messages={m} />)
  fireEvent.click(screen.getByText(m.example))
  expect(screen.getByRole("alert").textContent).toBe(m.invalid)
  fireEvent.click(screen.getByText(m.clear))
  expect(screen.queryByRole("alert")).toBeNull()
})

test("keeps the 2.015 km rounding boundary independent of row order and grouping", () => {
  const samples = ["502.4", "502.4", "502.4", "507.8"]
  for (const split of ["year", "sport", "none"]) {
    const rows = samples.map((n, i) =>
      row(split === "sport" && i === 0 ? "Ride" : "Run")
        .replace("5001.12", n)
        .replace("2024", split === "year" && i === 0 ? "2023" : "2024")
    )
    for (const order of [rows, [...rows].reverse()]) {
      const data = parse([header, ...order].join("\n"))
      if (typeof data === "string") throw Error(data)
      expect(report(data, "", "").total.distanceMm).toBe(2015000)
    }
  }
})
