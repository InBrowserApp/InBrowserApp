import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, beforeEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import Client from "./client"
import m from "./messages/en.json"
import { readCards, type ReadReply, type ReadRequest } from "./merge"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
class TestWorker {
  onmessage?: (event: MessageEvent<ReadReply>) => void
  async postMessage(batch: ReadRequest) {
    for (const { id, file } of batch) {
      const cards = await readCards(file).catch(() => "unreadable" as const)
      this.onmessage?.(new MessageEvent("message", { data: { id, cards } }))
    }
  }
  terminate() {}
}
beforeEach(() => vi.stubGlobal("Worker", TestWorker))
afterEach(() => {
  cleanup()
  vi.clearAllMocks()
  vi.unstubAllGlobals()
})

function values() {
  return Array.from(
    screen
      .getByText(m.outputCards, { selector: "dt" })
      .closest("dl")!
      .querySelectorAll("dd"),
    (item) => item.textContent
  )
}

test("previews duplicate removal and downloads the chosen contact count", async () => {
  render(<Client lang="en" messages={m} />)
  fireEvent.click(screen.getByRole("button", { name: m.example }))
  const button = await screen.findByRole("button", { name: m.download })
  await waitFor(() => expect(values()).toEqual(["3", "1"]))
  fireEvent.click(screen.getByRole("checkbox", { name: m.deduplicate }))
  expect(values()).toEqual(["4", "0"])
  fireEvent.click(button)
  const [file, filename] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(filename).toBe("merged-contacts.vcf")
  expect((await file.text()).match(/BEGIN:VCARD/g)).toHaveLength(4)
})

test("retains usable files when an unreadable one is added or removed", async () => {
  const { container } = render(<Client lang="en" messages={m} />)
  fireEvent.click(screen.getByRole("button", { name: m.example }))
  await screen.findByRole("button", { name: m.download })
  const input = container.querySelector('input[type="file"]')!
  fireEvent.change(input, {
    target: { files: [new File(["NOT VCF"], "broken.vcf")] },
  })
  await screen.findByText(m.unreadable)
  expect(values()).toEqual(["3", "1", "1"])
  fireEvent.click(
    screen.getByRole("button", {
      name: m.remove.replace("{name}", "broken.vcf"),
    })
  )
  expect(screen.queryByText(m.unreadable)).toBeNull()
  expect(values()).toEqual(["3", "1"])
})
