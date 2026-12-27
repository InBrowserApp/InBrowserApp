import { render, screen, fireEvent, cleanup } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { convert, type Result } from "./core/bib"
import Client from "./client"
import m from "./messages/en.json"
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const file = (s: string) => new File([s], "export.bib")
const article =
  '@Article{lee:24,\nAUTHOR={Lee, Kim and Costa, Ana},title="An {API} guide",year=0024,}'
async function read(text: string) {
  const result = await convert(file(text))
  if ("error" in result) throw Error(result.error)
  return { ...result, csv: await result.file.text() }
}
test("keeps keys and custom fields and skips comments, preambles and definitions", async () => {
  const { preview, csv } = await read(
    '\ufeffExported references\n% @hidden{test,}\r\n@string{site = "ABC"}\n@comment(test (note))\n@preamble{"example"}\n' +
      article +
      '\n@book(lee:24,title={Text},publisher=site # " Press", Custom_id = 001)'
  )
  expect(preview).toEqual([
    ["lee:24", "An {API} guide", "Lee, Kim and Costa, Ana", "0024"],
    ["lee:24", "Text", "", ""],
  ])
  expect(csv.replace(/^\uFEFF/, "")).toBe(
    'citation_key,entry_type,author,title,year,publisher,custom_id\r\nlee:24,article,"Lee, Kim and Costa, Ana",An {API} guide,0024,,\r\nlee:24,book,,Text,,"site # "" Press""",001\r\n'
  )
})
test("keeps DOI keys and reads parentheses in string and preamble values", async () => {
  const doi = "10.1016/S0001-8708(03)00013-7"
  const { preview, csv } = await read(
    `@string(prefix = "(Intro")
@preamble({continued)})
@misc{${doi},title=prefix,custom/id={001}}
@article(${doi},title="Another")
@misc{abc=123, title={Third}}
@misc{empty}
@misc(empty)
@misc(doi(2002))`
  )
  expect(preview.map(([key]) => key)).toEqual([
    doi,
    doi,
    "abc=123",
    "empty",
    "empty",
    "doi(2002)",
  ])
  expect(csv).toContain("custom/id")
  expect(csv).toContain(",misc,prefix,001")
})
test("retains nested braces, LaTeX, multiline fields and collisions", async () => {
  const title = "An {A, B} \\{test\\} \\LaTeX\nline"
  const { csv, preview } = await read(
    "@misc{ref,title={" +
      title +
      "},citation_key={a},entry_type={b},field.citation_key={c},month=jan}"
  )
  expect(preview[0]?.[1]).toBe(title)
  expect(csv).toContain(
    "field.citation_key,field.entry_type,field.field.citation_key,month"
  )
  expect(csv).toContain(",a,b,c,jan")
})
test("guards formulas and truncates long values only in previews", async () => {
  const title = "X".repeat(700)
  const { preview, csv } = await read(
    "@misc{+x,title={" + title + "},note={=1+1},doi={A;@x}}"
  )
  expect(preview[0]?.[1]).toHaveLength(512)
  expect(csv).toContain(title)
  expect(csv).toContain("'+x")
  expect(csv).toContain("'=1+1")
  expect(csv).toContain("A;'@x")
})
test("rejects broken entries even after a complete reference", async () => {
  for (const bad of [
    "@book{a,title={bad}",
    '@book{a,title="broken}',
    "@bad abc",
    "@string(broken = {missing end}",
    "@misc{broken title={Missing separator}}",
    "@misc{,}",
    "@misc{x,a=1,A=2}",
    "@book{a,title={broken",
    "@misc{x, title=}",
    "@misc{x, 1=}",
  ])
    expect(await convert(file(article + "\r\n% comment\r" + bad))).toEqual({
      error: "invalid",
      line: 4,
    })
  expect(await convert(file("  \n@comment{nothing}\n"))).toEqual({
    error: "empty",
  })
  expect(await convert(new File([new Uint8Array([255])], "bad.bib"))).toEqual({
    error: "error",
  })
  expect(
    await convert(new File([new Uint8Array(10485761)], "big.bib"))
  ).toEqual({ error: "large" })
  const many = Array.from({ length: 1000 }, (_, i) => "tag" + i + "=1").join(
    ","
  )
  expect(
    await convert(file("@misc{x," + many + "}" + "@misc{x,}".repeat(1000)))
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
  load(article.repeat(12))
  await screen.findByText("12")
  expect(container.querySelectorAll("tbody tr")).toHaveLength(10)
  fireEvent.click(screen.getByText(m.download))
  const [blob, name] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(name).toBe("references.csv")
  expect((await blob.text()).trim().split("\r\n")).toHaveLength(13)
  load("@book{x,year=2020}")
  await screen.findByText("2020")
  expect(screen.getAllByText("—")).toHaveLength(2)
  load("@bad")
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

test("does not swallow adjacent records when macros contain parentheses", async () => {
  const { csv, preview } = await read(
    '@misc{A,title={A}}\n@string(open="(")\n@misc(10.1002/(SICI)abc,date={2024-02-11},180-Day-Usage-Count={02})\n@string(close=")")\n@preamble({(})\n@misc{C,title={C}}'
  )
  expect(preview.map((row) => row[0])).toEqual(["A", "10.1002/(SICI)abc", "C"])
  expect(preview[1]?.[3]).toBe("2024")
  expect(csv).toContain("10.1002/(SICI)abc,misc,,2024-02-11,02")
  expect(csv).toContain("C,misc,C,,")
})

test("accepts ampersands in macro declarations, values and custom fields", async () => {
  const { csv } = await read(
    '@string{A&A = "Astronomy and Astrophysics"}\n@misc{k,journal=A&A,custom&field={note}}'
  )
  expect(csv).toContain("journal,custom&field")
  expect(csv).toContain("k,misc,A&A,note")
})
