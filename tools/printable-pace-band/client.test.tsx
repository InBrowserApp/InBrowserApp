import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react"
import { afterEach, expect, it, vi } from "vitest"
import PaceBand from "./client"
import { plan } from "./core/band"
import messages from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
it("rounds cumulative times once and includes the partial finish", () => {
  const fields = { hours: "４", minutes: "", seconds: "٠٠" }
  const band = plan("full", "km", fields).band!
  expect(band.splits).toHaveLength(42)
  expect(band.splits[4]).toEqual({ mark: 5, time: "0:28:26" })
  expect(band.splits[9]).toEqual({ mark: 10, time: "0:56:53" })
  expect(band.splits[41]?.time).toBe("3:58:53")
  expect(band.pace).toBe("5:41")
  expect(band.finish).toBe("4:00:00")
  const half = plan("half", "mi", {
    hours: "२",
    minutes: "00",
    seconds: "00",
  }).band!
  expect(half.splits).toHaveLength(13)
  expect(half.pace).toBe("9:09")
  expect(half.splits[12]?.time).toBe("1:59:00")
})
it("uses a single finish and rounds exact half seconds up", () => {
  const band = plan("ten", "km", {
    hours: "",
    minutes: "50",
    seconds: "05",
  }).band!
  expect(band.splits).toHaveLength(9)
  expect(band.splits[0]?.time).toBe("0:05:01")
  expect(band.finish).toBe("0:50:05")
})
it("updates both layouts, blocks invalid times and prints the selected size", () => {
  const print = vi.fn()
  vi.stubGlobal("print", print)
  const { container } = render(<PaceBand messages={messages} />)
  const paper = document.querySelector<HTMLElement>(".pace-print")!
  const [race, unit, size] = screen.getAllByRole("combobox")
  const [hours, minutes, seconds] = screen.getAllByRole("textbox")
  const edit = (input: HTMLElement, value: string) =>
    fireEvent.change(input, { target: { value } })
  const button = screen.getByRole("button", { name: messages.print })
  expect(within(container).getAllByRole("listitem")).toHaveLength(42)
  edit(race!, "five")
  edit(unit!, "mi")
  edit(size!, "Letter")
  expect(paper.dataset.size).toBe("Letter")
  for (const bad of ["24", "1.5", "-1", "xyz", ""]) {
    edit(hours!, bad)
    screen.getByRole("alert")
    expect(button).toHaveProperty("disabled", true)
    expect(paper.querySelector("ol")).toBeNull()
  }
  edit(seconds!, "59")
  expect(button).toHaveProperty("disabled", true)
  expect(container.querySelector('[aria-invalid="true"]')).toBeNull()
  edit(seconds!, "0")
  edit(minutes!, "1")
  expect(button).toHaveProperty("disabled", false)
  edit(minutes!, "60")
  expect([...container.querySelectorAll('[aria-invalid="true"]')]).toEqual([
    minutes,
  ])
  screen.getByRole("alert")
  edit(minutes!, "25")
  edit(seconds!, "60")
  screen.getByRole("alert")
  edit(seconds!, "0")
  expect(within(container).getAllByRole("listitem")).toHaveLength(3)
  expect(paper.querySelector("li span")?.textContent).toBe("0:08:03")
  expect(paper.querySelector(".pace-finish")?.textContent).toBe("0:25:00")
  fireEvent.click(button)
  expect(print).toHaveBeenCalledOnce()
})
