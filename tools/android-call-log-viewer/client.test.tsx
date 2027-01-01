import { render, screen, fireEvent, cleanup } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { convert, type Result } from "./core/calls"
import History from "./history"
import Client from "./client"
import m from "./messages/en.json"
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const file = (s: string) => new File([s], "calls.xml")
const row =
  '<call date="1704067200000" number="+12025550123" type="3" duration="0" contact_name="=1+2" presentation="1" subscription_id="secret"/>'
test("rejects damaged, unrelated, incomplete and oversized call logs", async () => {
  for (const xml of [
    "<smses/>",
    "<calls>",
    "<calls>bad</calls>",
    "<!DOCTYPE calls><calls/>",
    "<calls count='3'>" + row + "</calls>",
    "<calls count='bad'/>",
    "<calls><other/></calls>",
    ...["number", "date", "duration", "type"].map(
      (k) => "<calls>" + row.replace(k, "missing") + "</calls>"
    ),
    ...[
      'date="tomorrow"',
      'date="999999999999999"',
      'duration="-5"',
      'type="incoming"',
      'presentation="?"',
    ].map(
      (v) =>
        "<calls>" +
        row.replace(new RegExp(v.split("=")[0] + '="[^"]*"'), v) +
        "</calls>"
    ),
  ]) {
    expect(await convert(file(xml))).toEqual({ error: "invalid" })
  }
  const unreadable = file("<calls/>")
  vi.spyOn(unreadable, "slice").mockImplementation(() => {
    throw new DOMException("Unavailable")
  })
  expect(await convert(unreadable)).toEqual({ error: "error" })
  expect(await convert(file("<calls/>"))).toEqual({ error: "empty" })
  expect(await convert({ size: 33 * 1024 * 1024 } as File)).toEqual({
    error: "large",
  })
  expect(
    await convert(file("<calls>" + row.repeat(100001) + "</calls>"))
  ).toEqual({ error: "large" })
}, 20000)
test("handles a failed worker", () => {
  vi.stubGlobal("Worker", undefined)
  render(<Client lang="en" messages={m} />)
  fireEvent.click(screen.getByText(m.example))
  expect(screen.getByText(m.error)).toBeTruthy()
})
test("filters across pages and downloads all matches with protected fields", async () => {
  vi.stubGlobal(
    "Worker",
    class {
      onmessage!: (e: MessageEvent<Result>) => void
      async postMessage(f: File) {
        this.onmessage(new MessageEvent("message", { data: await convert(f) }))
      }
      terminate() {}
    }
  )
  const { container } = render(<Client lang="en" messages={m} />)
  fireEvent.click(screen.getByText(m.example))
  await screen.findByText("00:06:28")
  const search = screen.getByRole("searchbox")
  const change = (el: HTMLElement, value: string) =>
    fireEvent.change(el, { target: { value } })
  change(search, "sam")
  change(screen.getByRole("combobox"), "outgoing")
  expect(screen.getByText("00:02:15")).toBeTruthy()
  change(search, "555-0123")
  expect(container.querySelectorAll("tbody tr")).toHaveLength(2)
  change(search, "Alex")
  expect(screen.getByText(m.noMatches)).toBeTruthy()
  const load = (s: string) =>
    fireEvent.change(container.querySelector("input[type=file]")!, {
      target: { files: [file(s)] },
    })
  load(
    '<?xml-stylesheet href="calls.xsl"?><calls count="27"><call number="" date="1704067200001" duration="86401" type="99"/>' +
      row.repeat(26) +
      "</calls>"
  )
  await screen.findByText("1 / 2")
  expect(screen.getByText("Other · 99")).toBeTruthy()
  expect(screen.getByText("—")).toBeTruthy()
  expect(screen.getAllByText("24:00:01")).toHaveLength(2)
  fireEvent.click(screen.getByText(m.next))
  expect(container.querySelectorAll("tbody tr")).toHaveLength(2)
  fireEvent.click(screen.getByText(m.previous))
  change(screen.getByRole("combobox"), "missed")
  fireEvent.click(screen.getByText(m.download))
  const [blob, name] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(name).toBe("calls.csv")
  const csv = await blob.text()
  expect(csv).not.toMatch(/secret|other/)
  expect(csv.trim().split("\r\n")).toHaveLength(27)
  expect(csv).toContain(
    `2024-01-01T00:00:00.000Z,1704067200000,"'+12025550123","'=1+2",missed,3,0,1`
  )
  load("<smses/>")
  await screen.findByText(m.invalid)
  expect(screen.queryByText(m.download)).toBeNull()
  fireEvent.click(screen.getByText(m.clear))
  expect(screen.getByText(m.chooseFile)).toBeTruthy()
})
test("matches legacy caller codes exactly and respects Turkish casing", async () => {
  const result = await convert(
    file(`<calls>
 <call number="-1" type="3" date="0" duration="0"/>
 <call number="-10" type="3" date="0" duration="0"/>
 <call number="+1202" type="1" date="0" duration="0" contact_name="İpek Işık"/>
 </calls>`)
  )
  if ("error" in result) throw Error(result.error)
  render(<History calls={result.calls} m={m} lang="tr" />)
  const search = (value: string) =>
    fireEvent.change(screen.getByRole("searchbox"), { target: { value } })
  search("-1")
  expect(screen.getByText("-1")).toBeTruthy()
  expect(screen.getAllByRole("row")).toHaveLength(2)
  search("ipek ışık")
  expect(screen.getByText("+1202")).toBeTruthy()
})
