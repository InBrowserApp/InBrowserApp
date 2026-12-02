import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"

import { downloadBlob } from "@workspace/ui/lib/download-blob"

import Client from "./client"
import { maxBytes } from "./core/pattern"
import { frame, plotHeight, plotWidth } from "./core/plot"
import m from "./messages/en.json"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))

afterEach(() => {
  cleanup()
  vi.clearAllMocks()
})

const data = "2theta,intensity\n20,40\n21,400\n22,45"

function action(name: string) {
  return screen.getByRole<HTMLButtonElement>("button", { name })
}

function input() {
  return screen.getByRole<HTMLInputElement>("textbox", { name: /^Angle/ })
}

function plot() {
  return screen.getByRole("img", { name: m.chart })
}

test("selects an exact point by plot or keyboard entry, edits and removes labels, and exports a clean SVG", async () => {
  render(<Client messages={m} lang="en" />)
  expect(plot().querySelectorAll("[data-peak]")).toHaveLength(2)
  expect(input().value).toBe("38.2")
  fireEvent.click(action(m.add))
  expect(action(m.add).disabled).toBe(true)
  const label = screen.getByRole("textbox", { name: /Label at.*38\.2/ })
  fireEvent.change(label, { target: { value: "" } })
  expect(plot().textContent).toContain("38.2°")
  fireEvent.change(label, { target: { value: "(111) <A> & B" } })
  expect(plot().textContent).toContain("(111) <A> & B")

  vi.spyOn(plot(), "getBoundingClientRect").mockReturnValue(
    new DOMRect(0, 0, plotWidth, plotHeight)
  )
  fireEvent.pointerUp(plot(), { clientX: 200, clientY: 40, button: 0 })
  fireEvent.pointerUp(plot(), { clientX: 200, clientY: 120, button: 2 })
  expect(input().value).toBe("38.2")
  fireEvent.pointerUp(plot(), { clientX: frame.right, clientY: 150, button: 0 })
  expect(input().value).toBe("80")
  fireEvent.change(input(), { target: { value: "99" } })
  expect(input().getAttribute("aria-invalid")).toBe("true")
  expect(action(m.add).disabled).toBe(true)
  fireEvent.change(input(), { target: { value: "" } })
  expect(input().getAttribute("aria-invalid")).toBeNull()
  fireEvent.change(input(), { target: { value: "38.19" } })
  fireEvent.click(action(m.download))
  const call = vi.mocked(downloadBlob).mock.calls[0]!
  expect(call[1]).toBe("xrd-pattern.svg")
  const markup = await call[0].text()
  const svg = new DOMParser().parseFromString(markup, "image/svg+xml")
  expect(svg.querySelector("parsererror")).toBeNull()
  expect(svg.querySelector("svg")?.getAttribute("width")).toBe("1040")
  expect(svg.querySelector("[data-selection]")).toBeNull()
  expect(svg.querySelectorAll("[data-peak]")).toHaveLength(3)
  expect(svg.querySelector("svg")?.textContent).toContain("(111) <A> & B")
  fireEvent.click(
    screen.getByRole("button", { name: /Remove label at.*38\.2/ })
  )
  expect(plot().querySelectorAll("[data-peak]")).toHaveLength(2)
})

test("shows paste errors and retains the prior graph until an import succeeds", () => {
  render(<Client messages={m} lang="de" />)
  fireEvent.click(action(m.paste))
  const paste = screen.getByRole("textbox", { name: m.pasteHint })
  fireEvent.change(paste, {
    target: { value: "2theta,intensity\n20,30\n21,no" },
  })
  fireEvent.click(action(m.plotData))
  expect(screen.getByRole("alert").textContent).toBe(
    "Check the angle and intensity on line 3."
  )
  fireEvent.change(paste, { target: { value: data } })
  fireEvent.click(action(m.plotData))
  expect(screen.queryByRole("dialog")).toBeNull()
  expect(screen.getByText(m.pastedName)).toBeTruthy()
  expect(plot().querySelectorAll("[data-peak]")).toHaveLength(0)
  fireEvent.change(input(), { target: { value: "21,12" } })
  fireEvent.click(action(m.add))
  expect(plot().querySelector("[data-peak]")?.textContent).toBe("21°")
  fireEvent.click(action(m.example))
  expect(plot().querySelectorAll("[data-peak]")).toHaveLength(2)
})

test("opens files, handles errors and ignores a delayed read after another data source is chosen", async () => {
  const { container } = render(<Client messages={m} lang="en" />)
  const picker =
    container.querySelector<HTMLInputElement>('input[type="file"]')!
  const pickerClick = vi.spyOn(picker, "click")
  fireEvent.click(action(m.open))
  expect(pickerClick).toHaveBeenCalledOnce()
  fireEvent.change(picker, { target: { files: [] } })
  const file = new File([data], "scan.xye")
  fireEvent.change(picker, { target: { files: [file] } })
  await waitFor(() => expect(screen.getByText("scan.xye")).toBeTruthy())

  const bad = new File([], "bad.xye")
  vi.spyOn(bad, "text").mockRejectedValue(new Error("Read failed"))
  fireEvent.change(picker, { target: { files: [bad] } })
  await waitFor(() =>
    expect(screen.getByRole("alert").textContent).toBe(m.readFailed)
  )

  const huge = new File([], "huge.xye")
  Object.defineProperty(huge, "size", { value: maxBytes })
  fireEvent.change(picker, { target: { files: [huge] } })
  expect(screen.getByRole("alert").textContent).toBe(m.tooLarge)

  let complete!: (value: string) => void
  const slow = new File([], "slow.xye")
  vi.spyOn(slow, "text").mockReturnValue(
    new Promise((resolve) => {
      complete = resolve
    })
  )
  fireEvent.change(picker, { target: { files: [slow] } })
  fireEvent.click(action(m.example))
  await act(async () => complete(data))
  expect(screen.getByText(m.exampleName)).toBeTruthy()
})
