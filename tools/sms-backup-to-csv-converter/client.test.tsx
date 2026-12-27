import { render, screen, fireEvent, cleanup } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { convert, type Result } from "./core/sms"
import Client from "./client"
import m from "./messages/en.json"
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const file = (s: string) => new File([s], "messages.xml")
const sms =
  '<sms date="1704067200000" address="+12025550100" type="1" read="0" contact_name="Jane" body="=2+3"/>'
const mms = `<mms date="1704067201123" msg_box="2" read="1">
<parts><part ct="application/smil" text="layout"/><part ct="text/plain" text="A &amp; B"/><part ct="image/png" data="secret"/><part ct="text/plain" text="好&#10;🙂"/></parts>
<addrs><addr type="137" address="insert-address-token"/><addr type="151" address="123"/><addr type="151" address="456"/><addr type="130" address="cc"/><addr type="129" address="bcc"/><addr type="999" address="unknown"/></addrs></mms>`
test("keeps SMS and group MMS in source order without media", async () => {
  const r = await convert(
    file(
      `<?xml version="1.0"?><?xml-stylesheet href="sms.xsl"?><smses count="2">${sms}${mms}</smses>`
    )
  )
  if ("error" in r) throw Error(r.error)
  expect(r.preview[1]).toEqual([
    "2024-01-01 00:00:01",
    "MMS",
    "123~456",
    "A & B\n好\n🙂",
  ])
  const csv = await r.file.text()
  expect(csv).toContain("2024-01-01T00:00:00.000Z,1704067200000,SMS,1,")
  expect(csv).toContain("'+12025550100")
  expect(csv).toContain("'=2+3")
  expect(csv).toContain('MMS,2,,,,123~456,cc,bcc,1,"A & B\n好\n🙂"')
  expect(csv).not.toMatch(/secret|layout|unknown/)
})
test("rejects damaged, partial, unrelated and oversized input", async () => {
  for (const bad of [
    "<calls/>",
    "<!DOCTYPE smses><smses/>",
    "<smses>",
    "<smses count='2'>" + sms + "</smses>",
    "<smses count='no'/>",
    ...["date", "read", "type", "body", "address"].map(
      (k) => "<smses>" + sms.replace(k, "missing") + "</smses>"
    ),
    ...['date="tomorrow"', 'type="sent"', 'read="2"'].map(
      (v) =>
        "<smses>" +
        sms.replace(new RegExp(v.split("=")[0] + '="[^"]*"'), v) +
        "</smses>"
    ),
  ]) {
    expect(await convert(file(bad))).toEqual({ error: "invalid" })
  }
  expect(await convert(file("<smses/>"))).toEqual({ error: "empty" })
  expect(await convert({ size: 65 * 1024 * 1024 } as File)).toEqual({
    error: "large",
  })
  expect(
    await convert(file("<smses>" + sms.repeat(100001) + "</smses>"))
  ).toEqual({ error: "large" })
}, 20000)
test("keeps the first row of subsequent batches and a bounded preview", async () => {
  const r = await convert(file("<smses>" + sms.repeat(1999) + "</smses>"))
  if ("error" in r) throw Error(r.error)
  expect(r.preview).toHaveLength(10)
  expect((await r.file.text()).trim().split("\r\n")).toHaveLength(2000)
})
test("exports all rows and removes stale results when replaced", async () => {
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
  await screen.findByText(m.sampleOne)
  const load = (s: string) =>
    fireEvent.change(container.querySelector("input")!, {
      target: { files: [file(s)] },
    })
  load("<smses>" + sms.repeat(12) + "</smses>")
  await screen.findByText("12")
  expect(container.querySelectorAll("tbody tr")).toHaveLength(10)
  fireEvent.click(screen.getByText(m.download))
  const [blob, name] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(name).toBe("messages.csv")
  expect((await blob.text()).trim().split("\r\n")).toHaveLength(13)
  load(
    '<smses><mms date="0" read="1" msg_box="1"><parts><part ct="image/jpeg" data="test"/></parts></mms></smses>'
  )
  await screen.findByText("MMS")
  expect(screen.getAllByText("—")).toHaveLength(2)
  load("<calls/>")
  expect(screen.queryByText(m.download)).toBeNull()
  await screen.findByText(m.invalid)
  fireEvent.click(screen.getByText(m.clear))
  expect(screen.getByText(m.chooseFile)).toBeTruthy()
})
test("reports an unavailable worker", () => {
  vi.stubGlobal("Worker", undefined)
  render(<Client lang="en" messages={m} />)
  fireEvent.click(screen.getByText(m.example))
  expect(screen.getByText(m.error)).toBeTruthy()
})
test("uses stable MMS sequence numbers only when complete and guards alternate CSV delimiters", async () => {
  const parts =
    '<part ct="text/plain" seq="2" text="end"/><part ct="text/plain" seq="0" text="note;=1+1"/><part ct="text/plain" seq="0" text="second"/>'
  const record = (p: string) =>
    '<mms date="0" msg_box="1" read="1"><parts>' + p + "</parts></mms>"
  const r = await convert(
    file(
      "<smses>" +
        record(parts) +
        record(parts.replace('seq="2"', "")) +
        "</smses>"
    )
  )
  if ("error" in r) throw Error(r.error)
  expect(r.preview.map((row) => row[3])).toEqual([
    "note;=1+1\nsecond\nend",
    "end\nnote;=1+1\nsecond",
  ])
  expect(await r.file.text()).toContain("note;'=1+1\nsecond\nend")
})
