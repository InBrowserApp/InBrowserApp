import {
  render,
  screen,
  fireEvent,
  cleanup,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { convert, type Request, type Result } from "./core/birthdays"
import Client from "./client"
import m from "./messages/en.json"
import { downloadBlob } from "@workspace/ui/lib/download-blob"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const card = (fields: string) =>
  "BEGIN:VCARD\r\n" + fields + "\r\nEND:VCARD\r\n"
const file = (text: string) => new File([text], "book.vcf")
test("reads the first date, unfolds names, sorts and preserves duplicates", async () => {
  const raw =
    card(
      "item1.FN:Jo\\, A\r\n nn\\nLee\nBDAY:19901231\nBDAY:--0101\nEMAIL:secret"
    ) +
    card("N:Hill;Alex;;;\nBDAY;VALUE=date:--02-29").repeat(2) +
    card("FN:Sam\nBDAY:2000-01-03") +
    card("BDAY:--1231\nTEL:secret") +
    [
      "1900-02-29",
      "--0431",
      "00000101",
      "1990-0305",
      "2000-01-01T00:00:00",
      "03/04",
      "",
    ]
      .map((d) => card("FN:X\nBDAY:" + d))
      .join("")
  expect(await convert(file(raw))).toEqual({
    birthdays: [
      { name: "Sam", day: "01-03" },
      { name: "Alex Hill", day: "02-29" },
      { name: "Alex Hill", day: "02-29" },
      { name: "Jo, Ann Lee", day: "12-31" },
    ],
    skipped: 8,
  })
})
test("rejects truncated, oversized and empty exports", async () => {
  expect(await convert(file("BEGIN:VCARD"))).toBe("invalid")
  expect(await convert(file(card("FN:Lee")))).toBe("empty")
  expect(await convert(file(card("").repeat(10001)))).toBe("large")
  expect(await convert(file("x".repeat(8388609)))).toBe("large")
})
test("writes escaped all-day events and skips the non-leap century", async () => {
  const data = await convert(
    {
      title: m.event,
      selected: [
        { name: "A, B; $&", day: "02-29" },
        { name: "Z", day: "04-30" },
      ],
    },
    new Date(2099, 10, 1)
  )
  const raw = await (data as Blob).text()
  for (const field of [
    "DTSTART;VALUE=DATE:21040229",
    "DTSTART;VALUE=DATE:20990430",
    "SUMMARY:Birthday · A\\, B\\; $&",
    "DURATION:P1D",
    "TRANSP:TRANSPARENT",
    "RRULE:FREQ=YEARLY;BYMONTH=2;BYMONTHDAY=29",
    "RRULE:FREQ=YEARLY\r\n",
  ])
    expect(raw).toContain(field)
})
test("selects individual contacts and clears replacement errors", async () => {
  vi.stubGlobal(
    "Worker",
    class {
      onmessage!: (e: MessageEvent<Result>) => void
      async postMessage(input: Request) {
        this.onmessage(
          new MessageEvent("message", { data: await convert(input) })
        )
      }
      terminate() {}
    }
  )
  const { container } = render(<Client lang="en" messages={m} />)
  const click = (s: string) => fireEvent.click(screen.getByText(s))
  click(m.example)
  await screen.findByText("February 29")
  click(m.none)
  expect(screen.getByText(m.download).hasAttribute("disabled")).toBe(true)
  click(m.all)
  click("Mei Chen")
  click("Mei Chen")
  click("Alex Rivera")
  click(m.download)
  await waitFor(() =>
    expect(downloadBlob).toHaveBeenCalledWith(expect.any(Blob), "birthdays.ics")
  )
  const raw = await vi.mocked(downloadBlob).mock.calls[0]![0].text()
  expect(raw).toContain("Mei Chen")
  expect(raw).not.toContain("Alex")
  const load = (text: string) =>
    fireEvent.change(container.querySelector("input[type=file]")!, {
      target: { files: [file(text)] },
    })
  load(card("FN:Name\nBDAY:--0101").repeat(101))
  const range = await screen.findByRole("combobox")
  fireEvent.click(screen.getAllByRole("checkbox")[0]!)
  fireEvent.change(range, { target: { value: "100" } })
  expect(screen.getAllByRole("checkbox")).toHaveLength(1)
  expect(screen.getByRole<HTMLInputElement>("checkbox").checked).toBe(true)
  expect(screen.getByText("100 / 101")).toBeTruthy()
  const originalWorker = Worker
  vi.stubGlobal("Worker", undefined)
  click(m.download)
  expect(screen.getByRole("alert").textContent).toBe(m.failed)
  vi.stubGlobal("Worker", originalWorker)
  load("broken")
  await screen.findByText(m.invalid)
  expect(screen.queryByText(m.download)).toBeNull()
  click(m.clear)
  expect(document.activeElement?.textContent).toContain(m.chooseFile)
})
test("reports worker failure", async () => {
  vi.stubGlobal("Worker", undefined)
  render(<Client lang="en" messages={m} />)
  fireEvent.click(screen.getByText(m.example))
  expect(screen.getByRole("alert").textContent).toBe(m.invalid)
})
test("worker handles both invalid input and failed serialization", async () => {
  const worker = {
    postMessage: vi.fn(),
    onmessage: undefined as unknown as (e: { data: Request }) => Promise<void>,
  }
  vi.stubGlobal("self", worker)
  await import("./worker")
  await worker.onmessage({ data: file("") })
  expect(worker.postMessage).toHaveBeenCalledWith("invalid")
  vi.stubGlobal("crypto", undefined)
  await worker.onmessage({
    data: { selected: [{ name: "A", day: "02-28" }], title: m.event },
  })
  expect(worker.postMessage).toHaveBeenCalledWith("failed")
})
test("isolates unreadable names and ignores folded photos and unused fields", async () => {
  const bad = ";ENCODING=QUOTED-PRINTABLE;CHARSET=unknown:X"
  const raw =
    card(
      "FN:A\nN" +
        bad +
        "\nBDAY:--0102\nPHOTO;ENCODING=b:\n" +
        " " +
        "a".repeat(74) +
        "\n" +
        " b".repeat(32) +
        "="
    ) +
    card("FN:\u200b\nN:Hill;Lee\nBDAY:--0101") +
    card("FN" + bad + "\nBDAY:--0101") +
    card("FN:\u200b\nBDAY:--0101") +
    card("FN:" + "a".repeat(16385)) +
    card("FN;ENCODING=QUOTED-PRINTABLE:=4A=\n=6F=\n=65\nBDAY:--0103")
  expect(await convert(file(raw))).toEqual({
    birthdays: [
      { name: "Lee Hill", day: "01-01" },
      { name: "A", day: "01-02" },
      { name: "Joe", day: "01-03" },
    ],
    skipped: 3,
  })
})
