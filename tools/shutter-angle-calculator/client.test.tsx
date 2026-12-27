import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import Client from "./client"
import { calculate, initial, type Settings } from "./core/shutter"
import m from "./messages/en.json"

afterEach(cleanup)
const solve = (patch: Partial<Settings>, lang = "en") =>
  calculate({ ...initial, ...patch }, lang)

test("compares exposure times for the same shutter angle at capture rates", () => {
  const r = solve({}).result!
  expect(r).toMatchObject({
    angle: "180°",
    speed: "1/48 s",
    time: "≈ 20.833333 ms",
    duration: "≈ 41.666667 ms",
  })
  expect(r.comparison.map((v) => v.rate)).toEqual([25, 30, 50, 60, 120])
  expect(r.comparison.map((v) => v.speed)).toEqual([
    "1/50 s",
    "1/60 s",
    "1/100 s",
    "1/120 s",
    "1/240 s",
  ])
  expect(solve({ angle: "90", rate: "120" }).result?.speed).toBe("1/480 s")
})
test("distinguishes exact fractional presets, localized custom rates and decimal times", () => {
  expect(solve({ rate: "23.976" }).result).toMatchObject({
    fps: "24000/1001",
    speed: "≈ 1/47.952048 s",
  })
  expect(solve({ rate: "custom", custom: "23,976" }, "de").result?.speed).toBe(
    "1/47,952 s"
  )
  expect(solve({ mode: "speed", speed: "0,02" }, "de").result?.angle).toBe(
    "172,8°"
  )
  expect(solve({ mode: "speed", speed: "1／50" }).result?.angle).toBe("172.8°")
  expect(
    solve({ mode: "speed", rate: "59.94", speed: "١٠٠١/١٢٠٠٠٠" }, "ar").result
      ?.degrees
  ).toBe(180)
})
test("accepts exactly one frame without rounding over the boundary", () => {
  expect(
    solve({ mode: "speed", speed: "1001/30000", rate: "29.97" }).result?.degrees
  ).toBe(360)
  expect(solve({ mode: "speed", speed: "1/23.999999999999999" }).error).toBe(
    "long"
  )
  expect(
    solve({ angle: "360", rate: "custom", custom: "1" }).result?.duration
  ).toBe("1000 ms")
})
test("distinguishes missing values, invalid settings and overlong exposures", () => {
  for (const speed of ["-1/5", "1/0", "1/2/3", "x", "1e-5", "0".repeat(22)])
    expect(solve({ mode: "speed", speed }).error).toBe("speedError")
  for (const angle of ["0", "360.01", "-5"])
    expect(solve({ angle }).error).toBe("angleError")
  for (const custom of ["0.5", "100001", "a"])
    expect(solve({ rate: "custom", custom }).error).toBe("rateError")
  expect(solve({ rate: "custom" }).error).toBe("empty")
  expect(solve({ angle: " " }).error).toBe("empty")
})
test("switches directions, edits a custom rate, disables stale copy and resets", () => {
  render(<Client messages={m} lang="en" />)
  const select = screen.getByRole("combobox")
  const edit = (index: number, value: string) =>
    fireEvent.change(screen.getAllByRole("textbox")[index]!, {
      target: { value },
    })
  const status = screen.getByRole("status")
  fireEvent.click(screen.getByRole("radio", { name: m.angle }))
  expect(status.textContent).toContain("1/48 s")
  fireEvent.click(screen.getByRole("radio", { name: m.speed }))
  expect(status.textContent).toContain("172.8°")
  fireEvent.change(select, { target: { value: "59.94" } })
  expect(status.textContent).toContain(m.long)
  expect(
    screen.getByRole<HTMLButtonElement>("button", { name: m.copy }).disabled
  ).toBe(true)
  fireEvent.click(screen.getByText("1/120"))
  expect(status.textContent).toContain("179.82018°")
  fireEvent.change(select, { target: { value: "custom" } })
  edit(0, "25")
  edit(1, "1/50")
  expect(status.textContent).toContain("180°")
  fireEvent.click(screen.getByText(m.reset))
  expect(status.textContent).toContain("1/48 s")
})

test("offers usable shortcuts when switching to high-speed capture", () => {
  render(<Client messages={m} lang="en" />)
  const select = screen.getByRole("combobox")
  fireEvent.change(select, { target: { value: "240" } })
  fireEvent.click(screen.getByRole("radio", { name: m.speed }))
  expect(screen.getByRole("status").textContent).toContain("180°")
  fireEvent.click(screen.getByText("1/960"))
  expect(screen.getByRole("status").textContent).toContain("90°")
  fireEvent.click(screen.getByRole("radio", { name: m.angle }))
  fireEvent.click(screen.getByRole("radio", { name: m.speed }))
  expect(screen.getByRole<HTMLInputElement>("textbox").value).toBe("1/960")
  expect(solve({ rate: "custom", custom: "1000" }).speeds).toEqual([
    "1/1000",
    "1/2000",
    "1/4000",
    "1/8000",
  ])
})

test("waits for a custom rate before offering exposure shortcuts", () => {
  render(<Client messages={m} lang="en" />)
  fireEvent.change(screen.getByRole("combobox"), {
    target: { value: "custom" },
  })
  fireEvent.click(screen.getByRole("radio", { name: m.speed }))
  expect(screen.getByRole("status").textContent).toContain(m.empty)
  expect(screen.queryByText("1/50")).toBeNull()
})
