import { render, screen, fireEvent, cleanup } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { convert, type Result } from "./core/ris"
import Client from "./client"
import m from "./messages/en.json"
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const file = (s: string) => new File([s], "export.ris")
const journal =
  "TY  - JOURN\nTI  - =SUM(A1)\nAU  - Smith, Anne\nAU  - Doe, Jo\nAU  - Chen, Li\nKW  - field\nKW  - study\n    notes\nPY  - 2023\nC1  - report;=1+1\nER  -"
test("keeps source tags, author order, continuations and protects formula prefixes", async () => {
  const r = await convert(
    file(journal + "\n  TY  - BOOK\n  T1  - Maps\n  Y1  - 2022\n  ER  -")
  )
  if ("error" in r) throw Error(r.error)
  expect(r.preview[1]).toEqual(["BOOK", "Maps", "", "2022"])
  const csv = await r.file.text()
  expect(csv).toContain("TY,TI,AU,KW,PY,C1,T1,Y1")
  expect(csv).toContain(
    `JOURN,"'=SUM(A1)","Smith, Anne | Doe, Jo | Chen, Li",field | study notes,2023,report;'=1+1,,`
  )
  expect(csv).toContain("BOOK,,,,,,Maps,2022")
})
test("keeps wrapped values with their tags even when the first line is empty", async () => {
  const r = await convert(
    file(
      "TY  - JOUR\nTI  - Maps\nAB  - \n    First\u2028second\nKW  - one\nKW  -\n  two\nER  -"
    )
  )
  if ("error" in r) throw Error(r.error)
  expect(r.preview[0]).toEqual(["JOUR", "Maps", "", ""])
  expect(await r.file.text()).toContain("JOUR,Maps,First\u2028second,one | two")
})
test("previews mixed authors in order and preserves empty and wrapped fields", async () => {
  const r = await convert(
    file(`TY  - JOUR
C1  -
Y1  - 1900
DA  - 1950
A1  - First
AU  - Second
A1  - Third
AB  - Trade
      US - Canada
ER  -`)
  )
  if ("error" in r) throw Error(r.error)
  expect(r.preview[0]).toEqual(["JOUR", "", "First | Second | Third", "1950"])
  expect(await r.file.text()).toBe(
    "\uFEFFTY,C1,Y1,DA,A1,AU,AB\r\nJOUR,,1900,1950,First | Third,Second,Trade US - Canada\r\n"
  )
})
test("limits only the preview of long fields", async () => {
  const title = "研究".repeat(500)
  const r = await convert(file(`TY  - JOUR\nTI  -\nT1  - ${title}\nER  -`))
  if ("error" in r) throw Error(r.error)
  expect(r.preview[0]![1]).toBe(title.slice(0, 511) + "…")
  expect(await r.file.text()).toContain(title)
})
test("rejects invalid UTF-8, broken boundaries and excessive tables", async () => {
  for (const text of [
    "",
    journal + "\nTY  - JOUR",
    "  ",
    "ER  -",
    "TI  - orphan",
    "TY  -\nER  -",
    "TY  - JOUR\nER  - extra\nER  -",
    "TY  - BOOK\nTY  - JOUR\nER  -",
    "TY  - JOUR\nTI  - Paper\n      TY  - BOOK\n      TI  - Another\nER  -",
  ])
    expect(await convert(file(text))).toEqual({ error: "invalid" })
  expect(await convert(new File([new Uint8Array([255])], "bad"))).toEqual({
    error: "error",
  })
  expect(await convert({ size: 11000000 } as File)).toEqual({ error: "large" })
  expect(
    await convert(
      file(
        "TY  - GEN\n" +
          Array.from(
            { length: 100 },
            (_, i) =>
              String.fromCharCode(65 + Math.floor(i / 26), 65 + (i % 26)) +
              "  - test\n"
          ).join("") +
          "ER  -\n" +
          "TY  - GEN\nER  -\n".repeat(10000)
      )
    )
  ).toEqual({ error: "large" })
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
  await screen.findByText(m.sampleArticle)
  const load = (s: string) =>
    fireEvent.change(container.querySelector("input")!, {
      target: { files: [file(s)] },
    })
  load((journal + "\n").repeat(12))
  await screen.findByText("12")
  expect(container.querySelectorAll("tbody tr")).toHaveLength(10)
  fireEvent.click(screen.getByText(m.download))
  const [blob, name] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(name).toBe("references.csv")
  expect((await blob.text()).trim().split("\r\n")).toHaveLength(13)
  load("TY  - BOOK\nDA  - 2020\nER  -")
  await screen.findByText("2020")
  expect(screen.getAllByText("—")).toHaveLength(2)
  load("bad")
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
