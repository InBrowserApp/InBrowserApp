import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Client from "./client"
import m from "./messages/en.json"
import type { Reply } from "./worker"

const instances: MockWorker[] = []
class MockWorker {
  onmessage?: (event: { data: Reply }) => void
  onerror?: () => void
  postMessage = vi.fn()
  terminate = vi.fn()
  constructor() {
    instances.push(this)
  }
}

function setup() {
  vi.stubGlobal("Worker", MockWorker)
  const view = render(<Client lang="en" messages={m} />)
  const picker =
    view.container.querySelector<HTMLInputElement>('input[type="file"]')!
  return {
    pick(file: File) {
      fireEvent.change(picker, { target: { files: [file] } })
    },
    split() {
      fireEvent.click(screen.getByRole("button", { name: m.split }))
    },
  }
}

afterEach(() => {
  cleanup()
  instances.length = 0
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})
const file = new File(["x"], "contacts.vcf")
test("handles invalid sizes, localized counts, errors and cancellation", () => {
  const { pick, split } = setup()
  pick(file)
  const input = screen.getByLabelText(m.size)
  const edit = (value: string) => fireEvent.change(input, { target: { value } })
  edit("0.2")
  split()
  expect(screen.getByRole("alert").textContent).toBe(m.invalidSize)
  edit("٢")
  split()
  expect(instances[0]!.postMessage).toHaveBeenCalledWith({ file, size: 2 })
  act(() => instances[0]!.onmessage?.({ data: { kind: "tooMany", min: 3 } }))
  expect(screen.getByRole("alert").textContent).toBe(
    m.tooMany.replace("{min}", "3")
  )
  edit("๓")
  split()
  fireEvent.click(screen.getByText(m.cancel))
  expect(instances[1]!.terminate).toHaveBeenCalled()
  split()
  pick(new File(["x"], "next.vcf"))
  expect(instances[2]!.terminate).toHaveBeenCalled()
  split()
  act(() => instances[3]!.onerror?.())
  expect(screen.getByText(m.failed)).toBeTruthy()
})
test("paginates downloads, labels the final single card and clears results on edits", async () => {
  vi.spyOn(URL, "createObjectURL").mockReturnValue("blob:result")
  vi.spyOn(URL, "revokeObjectURL").mockImplementation(() => {})
  const { split } = setup()
  fireEvent.click(screen.getByText(m.example))
  const input = screen.getByLabelText(m.size)
  fireEvent.change(input, { target: { value: "2" } })
  split()
  const files = Array.from(
    { length: 21 },
    (_, i) => new File(["x"], i + ".vcf")
  )
  act(() =>
    instances[0]!.onmessage?.({
      data: { kind: "ready", size: 2, total: 41, files, zip: new Blob() },
    })
  )
  expect(screen.getByText("Contacts 1–2")).toBeTruthy()
  expect(screen.queryByText("Contact 41")).toBeNull()
  fireEvent.click(screen.getByText(m.more))
  expect(screen.getByText("Contact 41")).toBeTruthy()
  expect(
    screen.getByRole("link", { name: m.download }).getAttribute("download")
  ).toBe("contacts.zip")
  fireEvent.change(input, { target: { value: "3" } })
  expect(screen.queryByRole("link")).toBeNull()
})
