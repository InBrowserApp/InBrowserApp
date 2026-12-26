// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Client from "./client"
import m from "./messages/en.json"
import type { Font, Reply } from "./read"

class TestWorker {
  static latest: TestWorker
  constructor() {
    TestWorker.latest = this
  }
  onmessage!: (event: { data: Reply }) => void
  onerror!: () => void
  onmessageerror!: () => void
  postMessage = vi.fn()
  terminate = vi.fn()
  respond(data: Reply) {
    act(() => this.onmessage({ data }))
  }
}
function setup() {
  vi.stubGlobal("Worker", TestWorker)
  const { container } = render(<Client lang="en" messages={m} />)
  return () =>
    fireEvent.change(container.querySelector("input[type=file]")!, {
      target: { files: [new File([""], "test.pdf")] },
    })
}
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  vi.clearAllMocks()
})
function click(name: string) {
  fireEvent.click(screen.getByRole("button", { name }))
}
test("shows missing fonts, filters by name and copies beyond visible rows", async () => {
  const pick = setup()
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  pick()
  const font: Font = {
    name: "Helvetica",
    status: "missing",
    type: "Type1",
    unicode: false,
    subset: false,
    pages: [1, 2, 3, 5, 8, 9],
  }
  TestWorker.latest.respond([
    ...Array(50).fill(font),
    {
      ...font,
      type: "",
      name: "ABCDEF+Book",
      status: "embedded",
      unicode: true,
      subset: true,
    },
  ])
  expect(screen.getAllByRole("listitem")).toHaveLength(50)
  click(m.copy)
  await screen.findByText(m.copied)
  expect(writeText).toHaveBeenCalledWith(expect.stringContaining("ABCDEF+Book"))
  expect(writeText).toHaveBeenCalledWith(expect.stringContaining("1–3, 5, 8–9"))
  click(m.more)
  expect(screen.getAllByRole("listitem")).toHaveLength(51)
  const input = screen.getByRole("searchbox")
  fireEvent.change(input, { target: { value: "book" } })
  screen.getByText("ABCDEF+Book")
  expect(screen.getAllByRole("listitem")).toHaveLength(1)
  fireEvent.change(input, { target: { value: "xyz" } })
  screen.getByText(m.none)
  pick()
  TestWorker.latest.respond([font])
  expect(screen.queryByRole("searchbox")).toBeNull()
  screen.getByRole("button", { name: m.copy })
})
test("cancels, replaces files and recovers from read failures", () => {
  const pick = setup()
  pick()
  const worker = TestWorker.latest
  click(m.cancel)
  expect(worker.terminate).toHaveBeenCalled()
  pick()
  act(() => TestWorker.latest.onerror())
  screen.getByText(m.failed)
  for (const reason of ["locked", "limit"] as const) {
    pick()
    TestWorker.latest.respond(reason)
    expect(screen.getByRole("alert").textContent).toBe(m[reason])
  }
  pick()
  TestWorker.latest.respond([])
  screen.getByText(m.empty)
})
