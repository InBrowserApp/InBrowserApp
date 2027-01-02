import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { inspect, exportBook } from "./core/contacts"
import Client from "./client"
import m from "./messages/en.json"
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const card = (s: string) =>
  "BEGIN:VCARD\r\nVERSION:3.0\r\n" + s + "\r\nEND:VCARD\r\n"
const file = (s: string) => new File([s], "list.vcf")

test("finds secondary matches without conflating households or rewriting kept bytes", async () => {
  const a = card(
    "FN:花子\r\nTEL:123\r\nitem1.TEL;TYPE=HOME:+1 (202) 555-0142\r\nEMAIL:a@example.org\r\nEMAIL:aa@exam\r\n ple.org\r\nPHOTO;ENCODING=b:AAEC\r\nX-TEST:abc"
  )
  const b = card(
    "N:Li;Mei;;;\nEMAIL:AA@example.org\nEMAIL:aa@example.org\nORG:Lab;IT"
  )
  const c = card("FN:花子\nTEL:tel:+12025550142")
  const d = card(
    "FN:花子\nEMAIL:aa+tag@example.org\nTEL:12025550142\nTEL:tel:+12025550142;ext=123\nTEL:123"
  )
  const book = await inspect(file("\uFEFF" + a + b + c + d))
  if (typeof book === "string") throw Error(book)
  expect(book.matches).toBe(3)
  expect(book.groups).toEqual([
    { kind: "email", value: "aa@example.org", ids: [0, 1] },
    { kind: "phone", value: "+12025550142", ids: [0, 2] },
  ])
  expect(book.cards[1]).toMatchObject({ name: "Mei Li", company: "Lab / IT" })
  expect(await exportBook(book, new Set([1])).text()).toBe(a + c + d)
})

test("rejects incomplete and oversized backups", async () => {
  expect(await inspect(file("BEGIN:VCARD"))).toBe("invalid")
  expect(await inspect(file(card("FN:A").repeat(10001)))).toBe("large")
  expect(await inspect(file("a".repeat(16777217)))).toBe("large")
})
test("applies reversible exclusions across groups, restores and replaces files", async () => {
  vi.stubGlobal(
    "Worker",
    class {
      onmessage!: (e: MessageEvent) => void
      async postMessage(input: File) {
        this.onmessage(
          new MessageEvent("message", { data: await inspect(input) })
        )
      }
      terminate() {}
    }
  )
  const { container } = render(<Client lang="en" messages={m} />)
  const click = (s: string) => fireEvent.click(screen.getByText(s))
  const boxes = () => screen.getAllByRole<HTMLInputElement>("checkbox")
  const load = (s: string) =>
    fireEvent.change(container.querySelector("input[type=file]")!, {
      target: { files: [file(s)] },
    })
  click(m.example)
  await screen.findByText(m.email)
  fireEvent.click(boxes()[0]!)
  click(m.next)
  expect(boxes()[0]!.checked).toBe(true)
  click(m.download)
  const text = await vi.mocked(downloadBlob).mock.calls[0]![0].text()
  expect(text).not.toContain("Alex Rivera")
  expect(text).toContain("Mei Chen")
  click(m.previous)
  fireEvent.click(boxes()[0]!)
  expect(boxes()[0]!.checked).toBe(false)
  load(card("FN:One\nTEL:1234567").repeat(41))
  await screen.findByText(m.more)
  click(m.more)
  expect(boxes()).toHaveLength(41)
  load(card("EMAIL:a@b").repeat(2))
  await screen.findByText("Group 1 of 1")
  boxes().forEach((el) => fireEvent.click(el))
  expect(screen.getByText(m.empty)).toBeTruthy()
  click(m.restore)
  expect(boxes()[0]!.checked).toBe(false)
  load(
    card(
      "EMAIL:same@b\n".repeat(10000) +
        Array.from({ length: 8 }, (_, i) => "EMAIL:a" + i + "@b").join("\n")
    ) + card("EMAIL:same@b")
  )
  await screen.findByText("+3")
  expect(screen.getAllByText("same@b")).toHaveLength(3)
  load(card("FN:One"))
  await screen.findByText(m.none)
  load("broken")
  await screen.findByText(m.invalid)
  click(m.clear)
  expect(document.activeElement?.textContent).toContain(m.chooseFile)
  vi.stubGlobal("Worker", undefined)
  click(m.example)
  expect(screen.getByRole("alert").textContent).toBe(m.invalid)
})
test("worker reports invalid inputs", async () => {
  const worker = {
    postMessage: vi.fn(),
    onmessage: undefined as unknown as (e: { data: File }) => Promise<void>,
  }
  vi.stubGlobal("self", worker)
  await import("./worker")
  await worker.onmessage({ data: file("") })
  expect(worker.postMessage).toHaveBeenCalledWith("invalid")
})

test("ignores invalid addresses and same-card repeats without merging by name", async () => {
  const book = await inspect(
    file(
      card(
        "FN:Jo\nEMAIL:unavailable\nEMAIL:jo@example.org\nEMAIL:jo@example.org"
      ) + card("FN:Jo\nEMAIL:unavailable")
    )
  )
  expect(book).toBe("none")
})

test.each(["AGENT:", "AGENT:\r\n"])(
  "keeps legacy %s data but skips the agent's phone",
  async (agent) => {
    const owner = [
      "BEGIN: VCARD",
      "VERSION: 2.1",
      "FN:Owner",
      agent + "BEGIN:VCARD",
      "VERSION:2.1",
      "FN:Agent",
      "TEL:1234567",
      "END:VCARD",
      "EMAIL:owner@example.org",
      "END: VCARD",
      "",
    ].join("\r\n")
    const book = await inspect(
      file(owner + card("TEL:1234567\nEMAIL:owner@example.org"))
    )
    if (typeof book === "string") throw Error(book)
    expect(book.groups).toEqual([
      { kind: "email", value: "owner@example.org", ids: [0, 1] },
    ])
    expect(await exportBook(book, new Set([1])).text()).toBe(owner)
  }
)

test("bounds display fields while keeping the underlying vCard", async () => {
  const a = card(
    "ORG:" +
      ";".repeat(250000) +
      "\nN:" +
      ";".repeat(18000) +
      "\nEMAIL:mailto:info@example.org"
  )
  const book = await inspect(file(a + card("EMAIL:info@example.org")))
  if (typeof book === "string") throw Error(book)
  expect(book.cards[0]).toMatchObject({
    name: "",
    company: "",
    emails: ["info@example.org"],
  })
  expect(await book.cards[0]!.bytes.text()).toEqual(a)
})
