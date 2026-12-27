import { cleanup, render, screen, fireEvent, act } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Client from "./client"
import { calculate, blank, example } from "./core/score"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

test("uses unrounded power ratios and the full timer duration", () => {
  expect(calculate(example, "en").result).toEqual({
    tss: "96",
    intensity: "0.8",
    perHour: "64",
    duration: "5400 s",
  })
  expect(
    calculate({ ...blank, ftp: "200", np: "200", minutes: "60" }, "en").result
      ?.tss
  ).toBe("100")
  expect(
    calculate({ ...example, np: "300", hours: "" }, "en").result?.tss
  ).toBe("72")
  const ride = calculate(
    { ...example, np: "211", ftp: "237", seconds: "0,25" },
    "de"
  ).result!
  expect(ride.duration).toBe("5400,25 s")
  expect(Number(ride.tss.replace(",", "."))).toBeCloseTo(
    (100 * (211 / 237) ** 2 * 5400.25) / 3600,
    2
  )
  expect(
    calculate(
      {
        ...blank,
        ftp: "200",
        np: "200",
        hours: "1",
        seconds: "0.01799999999999999",
      },
      "en"
    ).result
  ).toMatchObject({
    tss: "100",
    duration: "3600.01799999999999999 s",
  })
  expect(calculate({ ...example, np: "٢٠٠" }, "ar").invalid).toEqual([])
})
test("rounds a half-way score without rounding the hourly rate first", () => {
  const ride = { ...blank, ftp: "108", np: "153", minutes: "81" }
  expect(calculate(ride, "en").result?.tss).toBe("270.938")
})
test("distinguishes missing fields from zero or malformed values", () => {
  expect(calculate(blank, "en")).toEqual({ invalid: [] })
  expect(calculate({ ...example, ftp: "" }, "en").result).toBeUndefined()
  for (const key of ["hours", "minutes", "seconds"])
    expect(calculate({ ...blank, [key]: "0" }, "en").invalid).toContain(key)
  for (const np of ["1e3", "x", "0", "-1", "10000", "22.5", "3".repeat(21)])
    expect(calculate({ ...example, np }, "en").invalid).toEqual(["np"])
  expect(
    calculate({ ...example, seconds: "60", minutes: "-1" }, "en").invalid
  ).toEqual(["minutes", "seconds"])
})
test("loads an example and blocks copying after invalid edits", () => {
  render(<Client lang="en" messages={m} />)
  fireEvent.click(screen.getByText(m.example))
  expect(screen.getByText("96")).toBeDefined()
  const fields = screen.getAllByRole("textbox")
  fireEvent.change(fields[0]!, { target: { value: "0" } })
  fireEvent.change(fields[4]!, { target: { value: "60" } })
  expect(screen.getByText(m.powerError)).toBeDefined()
  expect(screen.getByText(m.durationError)).toBeDefined()
  expect(
    screen.getByRole<HTMLButtonElement>("button", { name: m.copy }).disabled
  ).toBe(true)
  fireEvent.click(screen.getByText(m.clear))
  expect(screen.getByText(m.empty)).toBeDefined()
})
test("ignores cancelled reads and keeps the rider’s own FTP", () => {
  const workers: Worker[] = []
  vi.stubGlobal(
    "Worker",
    class {
      postMessage() {
        workers.push(this as unknown as Worker)
      }
      terminate() {}
    }
  )
  const { container } = render(<Client lang="de" messages={m} />)
  const pick = () =>
    fireEvent.change(container.querySelector("input[type=file]")!, {
      target: { files: [new File([], "test.fit")] },
    })
  const reply = (data: unknown) =>
    act(() => workers.at(-1)!.onmessage!(new MessageEvent("message", { data })))
  const [ftp, np, , minutes] = screen.getAllByRole<HTMLInputElement>("textbox")
  pick()
  fireEvent.click(screen.getByText(m.clear))
  reply("invalid")
  expect(screen.getByText(m.empty)).toBeDefined()
  fireEvent.click(screen.getByText(m.example))
  fireEvent.change(minutes!, { target: { value: "40" } })
  pick()
  reply("missing")
  expect(ftp!.value).toBe("")
  expect(np!.value).toBe("")
  expect(minutes!.value).toBe("40")
  pick()
  reply({ watts: 175, milliseconds: 3600100 })
  expect(ftp!.value).toBe("")
  expect(np!.value).toBe("175")
  pick()
  fireEvent.change(ftp!, { target: { value: "225" } })
  expect(screen.getByText(m.loading)).toBeDefined()
  reply({ watts: 225, milliseconds: 3600000 })
  expect(screen.getAllByText("100")).toHaveLength(2)
  expect(ftp!.value).toBe("225")
  expect(np!.value).toBe("225")
  pick()
  reply("missing")
  fireEvent.change(ftp!, { target: { value: "240" } })
  expect(screen.queryByText("100")).toBeNull()
  expect(screen.getByText(m.missing)).toBeDefined()
  expect(np!.value).toBe("")
  fireEvent.change(np!, { target: { value: "180" } })
  expect(
    screen.getByRole<HTMLButtonElement>("button", { name: m.copy }).disabled
  ).toBe(true)
  fireEvent.change(minutes!, { target: { value: "60" } })
  expect(screen.getAllByText("56,25")).toHaveLength(2)
  pick()
  act(() => workers.at(-1)!.onerror!(new ErrorEvent("error")))
  expect(screen.getByText(m.invalid)).toBeDefined()
})
