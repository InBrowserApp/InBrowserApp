import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react"
import { afterEach, expect, it, vi } from "vitest"
import Client from "./client"
import { readGcode } from "./core/metadata"
import messages from "./messages/en.json"

vi.mock("./core/metadata", { spy: true })
const read = vi.mocked(readGcode)

afterEach(() => {
  cleanup()
  vi.resetAllMocks()
})

function upload(container: HTMLElement, index: number, name: string) {
  fireEvent.change(container.querySelectorAll('input[type="file"]')[index]!, {
    target: { files: [new File(["G1 X40"], name)] },
  })
}

it("compares the example, shows signed time deltas, and filters unchanged rows", () => {
  render(<Client messages={messages} lang="en" />)
  fireEvent.click(screen.getByRole("button", { name: messages.example }))
  const table = screen.getByRole("table")
  const time = within(table).getByRole("row", { name: /Estimated print time/ })
  expect(time.textContent).toContain("1h 36m")
  expect(time.textContent).toContain("1h 14m")
  expect(time.textContent).toContain("−22m")
  expect(
    within(table).getByRole("rowheader", { name: messages.bed })
  ).toBeTruthy()
  fireEvent.click(screen.getByRole("button", { name: messages.changesOnly }))
  expect(
    within(table).queryByRole("rowheader", { name: messages.bed })
  ).toBeNull()
  expect(
    within(table).getByRole("rowheader", { name: messages.outerSpeed })
  ).toBeTruthy()
})

it("keeps each localized duration unit as one wrapping item", () => {
  render(<Client messages={messages} lang="zh-CN" />)
  fireEvent.click(screen.getByRole("button", { name: messages.example }))
  const time = screen.getByRole("row", { name: /Estimated print time/ })
  expect(
    within(time).getByText("36分钟").classList.contains("whitespace-nowrap")
  ).toBe(true)
  expect(
    within(time).getByText("−22分钟").classList.contains("whitespace-nowrap")
  ).toBe(true)
})

it("keeps one-sided values in the differences and updates the comparison after replacement", async () => {
  read
    .mockResolvedValueOnce({ layerHeight: { unit: "mm", values: [0.2] } })
    .mockResolvedValueOnce({})
    .mockResolvedValueOnce({ layerHeight: { unit: "mm", values: [0.2] } })
  const { container } = render(<Client messages={messages} lang="en" />)
  upload(container, 0, "standard.gcode")
  await screen.findByText("standard.gcode")
  expect(screen.queryByRole("table")).toBeNull()
  upload(container, 1, "draft.gcode")
  await screen.findByText(messages.missing)
  fireEvent.click(screen.getByRole("button", { name: messages.changesOnly }))
  expect(screen.getByText(messages.missing)).toBeTruthy()
  upload(container, 1, "equal.gcode")
  await screen.findByText(messages.noChanges)
  fireEvent.click(screen.getByRole("button", { name: messages.changesOnly }))
  expect(screen.getAllByText("0.2 mm")).toHaveLength(2)
})

it("recovers from an invalid file and ignores a superseded read", async () => {
  let resolve!: (value: Awaited<ReturnType<typeof readGcode>>) => void
  read
    .mockReturnValueOnce(
      new Promise((done) => {
        resolve = done
      })
    )
    .mockResolvedValueOnce(undefined)
    .mockResolvedValueOnce({})
    .mockResolvedValueOnce({})
  const { container } = render(<Client messages={messages} lang="en" />)
  upload(container, 0, "slow.gcode")
  expect(screen.getByRole("status").textContent).toBe(messages.reading)
  upload(container, 0, "invalid.bgcode")
  expect((await screen.findByRole("alert")).textContent).toBe(messages.invalid)
  resolve({ time: { unit: "second", values: [120] } })
  upload(container, 0, "original.gcode")
  await screen.findByText("original.gcode")
  expect(screen.queryByText("slow.gcode")).toBeNull()
  upload(container, 1, "updated.gcode")
  await screen.findByText(messages.noSettings)
})
