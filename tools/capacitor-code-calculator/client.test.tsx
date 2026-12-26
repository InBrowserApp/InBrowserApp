import { afterEach, expect, test, vi } from "vitest"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { renderToString } from "react-dom/server"
import { readCapacitor } from "./core/capacitance"
import Client from "./client"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const read = (text: string, lang = "en") => readCapacitor(text, lang)
test("decodes digit multipliers and tolerance limits", () => {
  expect(read("104")).toMatchObject({
    values: ["100000 pF", "100 nF", "0.1 µF"],
    best: 1,
    details: undefined,
  })
  expect(read(" 473 j ")).toMatchObject({
    code: "473J",
    details: { tolerance: "±5%", range: "44.65 – 49.35 nF" },
  })
  expect(read("100K")).toMatchObject({ details: { range: "9 – 11 pF" } })
  expect(read("105M")).toMatchObject({ details: { range: "0.8 – 1.2 µF" } })
  expect(read("479Z")).toMatchObject({
    details: { tolerance: "−20% / +80%", range: "3.76 – 8.46 pF" },
  })
  expect(read("478")).toMatchObject({
    values: ["0.47 pF", "0.00047 nF", "0.00000047 µF"],
  })
})
test("every marking round-trips through all three units", () => {
  for (let i = 100; i < 1000; i++) {
    const result = read(String(i))
    if (typeof result !== "object") throw Error(String(i))
    for (const value of result.values)
      expect(read(value)).toMatchObject({ code: String(i) })
  }
})
test("accepts localized input without rounding or guessing ambiguous codes", () => {
  for (const text of ["0.1uF", "0.1μF", "100nf", "100000 pF", "１0４"])
    expect(read(text)).toMatchObject({ code: "104" })
  expect(read("0,1 µF", "de")).toMatchObject({ code: "104" })
  expect(read("١٠٤", "ar")).toMatchObject({ code: "104" })
  expect(read("๑๐๔", "th")).toMatchObject({ code: "104" })
  expect(read("104K", "tr")).toMatchObject({ details: { tolerance: "±%10" } })
  for (const text of [
    "123 nF",
    "0.10000000000000000000000001 µF",
    "0.09 pF",
    "1e3 uF",
  ])
    expect(read(text)).toBe("inexact")
  for (const text of [
    "00",
    "000",
    "004",
    "100V",
    "104K",
    "K",
    "102X",
    "1mF",
    "-1 pF",
    "0uF",
    "bad nF",
    "47",
  ])
    expect(read(text)).toBe("invalid")
})
test("shows readings, copies the tolerance and clears stale output", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client lang="en" messages={m} />)
  screen.getByText(m.empty)
  fireEvent.click(screen.getByText("473J"))
  screen.getByText("44.65 – 49.35 nF")
  fireEvent.click(screen.getByText(m.copy))
  await screen.findByText(m.copied)
  expect(writeText).toHaveBeenCalledWith(
    "473J = 47000 pF = 47 nF = 0.047 µF\n±5% (44.65 – 49.35 nF)"
  )
  const field = screen.getByLabelText(m.input)
  fireEvent.change(field, { target: { value: "123 nF" } })
  screen.getByText(m.inexact)
  expect(screen.queryByText(m.copy)).toBeNull()
  fireEvent.click(screen.getByText(m.clear))
  expect(field).toHaveProperty("value", "")
})
test("keeps a code entered before hydration", () => {
  const calculator = <Client lang="en" messages={m} />
  const container = document.body.appendChild(document.createElement("div"))
  container.innerHTML = renderToString(calculator)
  fireEvent.change(screen.getByLabelText(m.input), { target: { value: "222" } })
  render(calculator, { container, hydrate: true })
  screen.getByText("2.2 nF")
})
