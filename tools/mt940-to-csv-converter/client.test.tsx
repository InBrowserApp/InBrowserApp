import { render, screen, fireEvent, cleanup } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { convert, type Result } from "./core/mt940"
import Client from "./client"
import m from "./messages/en.json"
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const file = (s: string) => new File([s], "export.sta")
const start = ":20:REF\n:25:000123\n:60F:C240229EUR100,00\n"
const end = ":62F:C240229EUR105,30"
const entry = ":61:2402290229C5,30NTRFSALE//A1\n:86:Supplies\n"
const journal = start + entry + end
test("keeps accounts separate, handles reversals, exact decimals and spreadsheet text", async () => {
  const source =
    start +
    entry +
    ":61:240229RD002,NTRFREF\nextra\n:86:=1+1\nnext;=2\n:86:more\n" +
    ":61:240229    RC3,845NTRF//ABC\n" +
    end +
    "\n" +
    start.replace("000123", "002").replace("EUR", "USD").replace("60F", "60M") +
    ":61:240229DF12,00NTRF@note\n" +
    end.replace("EUR", "USD").replace("62F", "62M")
  const r = await convert(file(source.replaceAll("\n", "\r\n")))
  if ("error" in r) throw Error(r.error)
  expect(r.total).toBe(4)
  expect(r.preview[1]).toEqual([
    "240229",
    "000123",
    "=1+1 next;=2 more",
    "2 EUR",
  ])
  const csv = await r.file.text()
  expect(csv).toContain("000123,240229,0229,5.30,EUR,C,NTRF,SALE//A1,Supplies")
  expect(csv).toContain(`2,EUR,RD,NTRF,REF extra,"'=1+1 next;'=2 more"`)
  expect(csv).toContain("-3.845,EUR,RC,NTRF,//ABC")
  expect(csv).toContain(`002,240229,,-12.00,USD,D,NTRF,"'@note"`)
})
test("resets the continuation field when the next entry has no details", async () => {
  const r = await convert(
    file(start + entry + ":61:240229D3,00FTRFNOTE\nsecond line\n" + end)
  )
  if ("error" in r) throw Error(r.error)
  expect(r.preview.map((row) => row[2])).toEqual([
    "Supplies",
    "NOTE second line",
  ])
})
test("refuses partial results, invalid dates, conflicting currencies and oversized statements", async () => {
  for (const bad of [
    start,
    entry,
    end,
    start + start,
    journal + "\n:20:NEXT",
    journal.replace("5,30NTRF", "12E3NTRF"),
    start + entry + ":61 240229C20,00NTRF\n" + end,
    start + end.replace("EUR", "USD"),
    start + start.slice(start.indexOf(":60F:")),
    start + entry + end + "\n" + start,
    start + ":25:changed",
    start + ":61:bad",
    journal.replace("2402290229", "2302290229"),
    journal.replace("0229C5", "0230C5"),
    journal.replace("240229EUR100", "241300EUR100"),
    journal.replace("240229EUR100", "240200EUR100"),
    journal.replace("240229EUR100", "240030EUR100"),
    journal.replace("000123", ""),
    start + ":61:240229C1.234,56NTRFREF\n" + end,
  ])
    expect(await convert(file(bad))).toEqual({ error: "invalid" })
  expect(await convert(file(start + end))).toEqual({ error: "empty" })
  expect(await convert({ size: 9000000 } as File)).toEqual({ error: "large" })
  expect(await convert(file(start + entry.repeat(50001) + end))).toEqual({
    error: "large",
  })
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
  await screen.findByText(m.samplePayment)
  const load = (s: string) =>
    fireEvent.change(container.querySelector("input")!, {
      target: { files: [file(s)] },
    })
  load((journal + "\n").repeat(12))
  await screen.findByText("12")
  expect(container.querySelectorAll("tbody tr")).toHaveLength(10)
  fireEvent.click(screen.getByText(m.download))
  const [blob, name] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(name).toBe("transactions.csv")
  expect((await blob.text()).trim().split("\r\n")).toHaveLength(13)
  fireEvent.change(container.querySelector("input")!, {
    target: {
      files: [
        new File(
          [start, entry.trimEnd(), new Uint8Array([233]), "\n", end],
          "old.sta"
        ),
      ],
    },
  })
  await screen.findByText(m.legacy)
  expect(screen.getByText("Suppliesé")).toBeTruthy()
  load(start + ":61:240229C1,00NTRF\n:86:\n" + end)
  await screen.findByText("—")
  load(start)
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
