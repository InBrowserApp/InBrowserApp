// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Client from "./client"
import { scan } from "./scan"
import m from "./messages/en.json"

vi.mock("./scan", () => ({ scan: vi.fn() }))
afterEach(() => {
  cleanup()
  vi.clearAllMocks()
})
function setup() {
  const { container } = render(<Client lang="en" messages={m} />)
  return () =>
    fireEvent.change(container.querySelector("input[type=file]")!, {
      target: { files: [new File(["pdf"], "Report.pdf")] },
    })
}
const pages = Array.from({ length: 13 }, (_, i) => ({
  number: i + 1,
  color: [1, 3, 4].includes(i + 1),
  image: "image.jpg",
}))
test("changes page groups across batches, resets and clears", async () => {
  vi.mocked(scan).mockResolvedValue(pages)
  setup()()
  await screen.findByText("1, 3-4")
  screen.getByText("2, 5-13")
  fireEvent.click(screen.getByText("Page 2"))
  screen.getByText("1-4")
  screen.getByText("1–12 / 13")
  fireEvent.click(screen.getByText(m.next))
  screen.getByText("13 / 13")
  expect(document.activeElement).toBe(
    screen.getByText("Page 13").closest("button")
  )
  fireEvent.click(screen.getByText("Page 13"))
  screen.getByText("1-4, 13")
  fireEvent.click(screen.getByText(m.previous))
  expect(document.activeElement).toBe(
    screen.getByText("Page 1").closest("button")
  )
  fireEvent.click(screen.getByText(m.reset))
  screen.getByText("1, 3-4")
  fireEvent.click(screen.getByText(m.clear))
  expect(document.activeElement).toBe(
    screen.getByRole("button", { name: m.chooseFile })
  )
  expect(screen.queryByText("1, 3-4")).toBeNull()
})
test("does not display a previous range after a file fails", async () => {
  vi.mocked(scan)
    .mockResolvedValueOnce(pages)
    .mockRejectedValueOnce(new Error())
  const choose = setup()
  choose()
  await screen.findByText("1, 3-4")
  choose()
  await screen.findByText(m.failed)
  expect(screen.queryByText("1, 3-4")).toBeNull()
})
test("cancels a pending render", async () => {
  vi.mocked(scan).mockImplementationOnce(async (_, signal, progress) => {
    progress(1, 5)
    return new Promise<never>((_, reject) =>
      signal.addEventListener("abort", () => reject(new Error()))
    )
  })
  setup()()
  screen.getByText("Checking page 1 of 5…")
  fireEvent.click(screen.getByText(m.cancel))
  expect(document.activeElement).toBe(
    screen.getByRole("button", { name: m.chooseFile })
  )
  expect(vi.mocked(scan).mock.calls[0]![1].aborted).toBe(true)
})
