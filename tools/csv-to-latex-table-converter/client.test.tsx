import { renderToString } from "react-dom/server"
import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, test, expect, vi } from "vitest"
import { limit, parse } from "@workspace/record-csv/grid"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { defaults, format } from "./core/latex"
import Converter from "./client"
import m from "./messages/en.json"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

test("treats LaTeX, quoted lines and row modifiers as text", () => {
  const records = parse(
    'Name,Cost\n"R&D, Inc.",25%\n[1],"$2\nnet"\n*x,0012\n\\textbf{a},#_~^',
    ","
  )!.records!
  expect(format(records, defaults)).toBe(
    [
      "\\begin{tabular}{ll}",
      "\\hline",
      "\\textbf{Name} & \\textbf{Cost} \\\\",
      "\\hline",
      "R\\&D, Inc. & 25\\% \\\\",
      "{}[1] & \\$2 net \\\\",
      "{}*x & 0012 \\\\",
      "\\textbackslash{}textbf\\{a\\} & \\#\\_\\textasciitilde{}\\textasciicircum{} \\\\",
      "\\hline",
      "\\end{tabular}",
    ].join("\n")
  )
})
test("skips the middle rule for a lone heading and preserves empty fields", () => {
  const opts = { ...defaults, align: "r", rules: true }
  expect(format([["A"]], opts)).not.toContain("midrule")
  expect(
    format([["a--b", "", "x<y|z>"]], { ...opts, columnHeaders: false })
  ).toBe(
    [
      "\\begin{tabular}{rrr}",
      "\\toprule",
      "a-{}-b &  & x\\textless{}y\\textbar{}z\\textgreater{} \\\\",
      "\\bottomrule",
      "\\end{tabular}",
    ].join("\n")
  )
})

const button = (name: string) => screen.getByRole("button", { name })
const click = (name: string) => fireEvent.click(button(name))
const edit = (name: string, value: string) =>
  fireEvent.change(screen.getByLabelText(name), { target: { value } })
const code = () => (screen.getByLabelText(m.code) as HTMLTextAreaElement).value

test("updates the fragment, copies and downloads it, clears stale output", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Converter lang="en" messages={m} />)
  click(m.example)
  const input = screen.getByLabelText<HTMLTextAreaElement>(m.input)
  expect(document.activeElement).toBe(input)
  expect([input.selectionStart, input.selectionEnd]).toEqual([
    0,
    input.value.length,
  ])
  expect(code()).toContain("\\textbf{Item}")
  edit(m.align, "c")
  fireEvent.click(screen.getByLabelText(m.rules))
  expect(code()).toContain("{cc}")
  expect(code()).toContain("\\midrule")
  screen.getByText("\\usepackage{booktabs}")
  fireEvent.click(screen.getByLabelText(m.columnHeaders))
  expect(code()).not.toContain("\\midrule")
  click(m.copy)
  await waitFor(() => expect(writeText).toHaveBeenCalledWith(code()))
  click(m.download)
  expect(downloadBlob).toHaveBeenCalledWith(expect.any(Blob), "table.tex")
  edit(m.delimiter, "|")
  edit(m.input, "a|b\nx")
  screen.getByText(m.uneven.replace("{row}", "2"))
  expect(code()).toBe("")
  expect(button(m.download).hasAttribute("disabled")).toBe(true)
  click(m.clear)
  expect(document.activeElement).toBe(input)
  expect(screen.getByLabelText(m.align)).toHaveProperty("value", "l")
  edit(m.input, 'A,"')
  screen.getByText(m.invalid)
})
test("reads UTF-8 files and recovers from invalid or oversized replacements", async () => {
  const { container } = render(<Converter lang="en" messages={m} />)
  const open = (file: File) =>
    fireEvent.change(container.querySelector("input[type=file]")!, {
      target: { files: [file] },
    })
  open(new File(["A\tB\n1\t2"], "table.tsv"))
  await waitFor(() => expect(code()).toContain("1 & 2"))
  open(new File(["x".repeat(limit + 1)], "big.csv"))
  screen.getByText(m.large)
  expect(code()).toBe("")
  open(new File([new Uint8Array([255])], "bad.csv"))
  await screen.findByText(m.fileError)
  open(new File(["A,B\n3,4"], "demo.csv"))
  await waitFor(() => expect(code()).toContain("3 & 4"))
})

test("keeps pasted rows when hydration finishes and alignment changes", () => {
  const view = <Converter lang="en" messages={m} />
  const container = document.body.appendChild(document.createElement("div"))
  container.innerHTML = renderToString(view)
  edit(m.input, 'Name,Quote\nGold,"""hello"""')
  render(view, { container, hydrate: true })
  edit(m.align, "r")
  expect(code()).toContain("{rr}")
  expect(code()).toContain("Gold & \\texttt{\\char34}hello\\texttt{\\char34}")
})

test("keeps adjacent punctuation distinct", () => {
  expect(format([["a!`b"]], defaults)).toContain("a!{}`b")
  expect(format([["c?`d"]], defaults)).toContain("c?{}`d")
  expect(format([["3''", "``code``"]], defaults)).toContain("3'{}'")
  expect(format([["``code``"]], defaults)).toContain("`{}`code`{}`")
})
