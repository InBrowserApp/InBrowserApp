import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, it, vi } from "vitest"
import Client from "./client"
import m from "./messages/en.json"
import { analyze } from "./core/compare"
class Reader {
  terminate = vi.fn()
  postMessage = vi.fn()
  onmessage!: (ev: { data: unknown }) => void
  onerror!: () => void
}
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})
const click = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }))
function setup() {
  const jobs: Reader[] = []
  vi.stubGlobal(
    "Worker",
    class extends Reader {
      constructor() {
        super()
        jobs.push(this)
      }
    }
  )
  const { container } = render(<Client messages={m} lang="en" />)
  return {
    jobs,
    open: (files: File[]) =>
      fireEvent.change(container.querySelector("input")!, {
        target: { files },
      }),
  }
}
it("copies the filtered group and clears the import", async () => {
  const { jobs } = setup()
  const copy = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue()
  click(m.example)
  expect(screen.getByText(m.loading)).toBeTruthy()
  const reader = jobs[0]!
  const data = await analyze(reader.postMessage.mock.calls[0]![0])
  act(() => reader.onmessage({ data }))
  expect(screen.getByText("@alex")).toBeTruthy()
  fireEvent.click(screen.getByText(m.mutual))
  const search = screen.getByRole("searchbox")
  fireEvent.change(search, { target: { value: "@SAM" } })
  click(m.copy)
  await screen.findByText(m.copied)
  expect(copy).toHaveBeenCalledWith("sam")
  fireEvent.change(search, { target: { value: "nobody" } })
  expect(screen.getByText(m.noMatch)).toBeTruthy()
  click(m.clear)
  expect(document.activeElement).toBe(
    screen.getByRole("button", { name: m.chooseFile })
  )
})
it("cancels pending reads, reports errors and handles empty or long lists", () => {
  const { jobs, open } = setup()
  const file = new File([], "archive.zip")
  open([file])
  open([file])
  expect(jobs[0]!.terminate).toHaveBeenCalled()
  act(() => jobs[1]!.onerror())
  expect(screen.getByRole("alert").textContent).toBe(m.invalid)
  open([file])
  act(() =>
    jobs[2]!.onmessage({
      data: {
        onlyFollowing: Array.from({ length: 101 }, (_, i) => "name" + i),
        onlyFollowers: [],
        mutual: [],
      },
    })
  )
  expect(screen.queryByText("@name100")).toBeNull()
  expect(screen.getByText("100 / 101")).toBeTruthy()
  click(m.more)
  expect(screen.getByText("101 / 101")).toBeTruthy()
  expect(screen.queryByText(m.more)).toBeNull()
  expect(screen.getByText("@name100")).toBeTruthy()
  fireEvent.click(screen.getByText(m.onlyFollowing))
  expect(screen.getByText("@name100")).toBeTruthy()
  const list = screen.getByRole("list")
  list.scrollTop = 500
  fireEvent.change(screen.getByRole("searchbox"), { target: { value: "name" } })
  expect(screen.getByRole("list").scrollTop).toBe(0)
  expect(screen.queryByText("@name100")).toBeNull()
  fireEvent.change(screen.getByRole("searchbox"), { target: { value: "" } })
  fireEvent.click(screen.getByText(m.onlyFollowers))
  expect(screen.getByText(m.empty)).toBeTruthy()
})
