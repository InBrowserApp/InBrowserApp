import {
  cleanup,
  render,
  screen,
  fireEvent,
  waitFor,
} from "@testing-library/react"
import { afterEach, test, expect, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { read, partition, output, limit } from "./core/ded"
import Tool from "./client"
import m from "./messages/en.json"
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(cleanup)

test("compares parsed records, excluding physical blank lines", () => {
  const text =
    '\uFEFFsep=;\r\nCode;Label\r\n\r\n007;"a;""b""\nc"\r\n7;Tea\r\n007;"a;""b""\nc"\r\n'
  const { records, format } = read(text, "")!
  expect(records).toEqual([
    ["Code", "Label"],
    ["007", 'a;"b"\nc'],
    ["7", "Tea"],
    ["007", 'a;"b"\nc'],
  ])
  const result = partition(records!.slice(1), null, false)
  expect(result.removed).toEqual([records![1]])
  expect(output(result.kept, records![0], format!).text).toBe(
    'sep=;\r\nCode;Label\r\n007;"a;""b""\nc"\r\n7;Tea\r\n'
  )
})
test("keeps source order and incomplete keys, without collisions on delimiters", () => {
  const rows = [
    ["a,b", "c", "1"],
    ["a", "b,c", "2"],
    ["", "c", "3"],
    ["", "c", "4"],
    ["a,b", "c", "5"],
    ["a", "b,c", "6"],
    ["a,b", "c", "7"],
  ]
  const pick = (...ids: number[]) => ids.map((i) => rows[i - 1])
  expect(partition(rows, [0, 1], true)).toEqual({
    kept: pick(3, 4, 6, 7),
    removed: pick(1, 2, 5),
  })
  expect(partition(rows, [0, 1], false)).toEqual({
    kept: pick(1, 2, 3, 4),
    removed: pick(5, 6, 7),
  })
  expect(
    partition([["x"], ["X"], ["x "], [""], [""]], null, false).removed
  ).toEqual([[""]])
})
test("rejects malformed and out-of-bounds input", () => {
  expect(read("\n", "")).toBeNull()
  expect(read('a,"b', ",")?.error).toBe("invalid")
  expect(read("a,b\nc", ",")).toMatchObject({ error: "uneven", row: 2 })
  for (const text of [
    "茶".repeat(limit / 2),
    "a".repeat(limit + 1),
    ",".repeat(100),
    "a\n".repeat(50001),
  ])
    expect(read(text, ",")?.error).toBe("large")
})
function setup() {
  const view = render(<Tool lang="en" messages={m} />)
  return (file: File) =>
    fireEvent.change(view.container.querySelector("input")!, {
      target: { files: [file] },
    })
}
const click = (label: string) => fireEvent.click(screen.getByText(label))
const paste = (value: string) =>
  fireEvent.change(screen.getByRole("textbox"), { target: { value } })
test("chooses key columns, previews removed data and downloads a TSV", () => {
  setup()
  click(m.example)
  click(m.selected)
  expect(screen.getByText(m.choose)).toBeTruthy()
  const box = screen.getAllByRole("checkbox")[1]!
  fireEvent.click(box)
  fireEvent.click(box)
  fireEvent.click(box)
  fireEvent.change(screen.getAllByRole("combobox")[1]!, {
    target: { value: "last" },
  })
  click(m.removed)
  expect(screen.getByText("2", { selector: "td" })).toBeTruthy()
  click(m.all)
  fireEvent.change(screen.getAllByRole("combobox")[0]!, {
    target: { value: "\t" },
  })
  paste("x\ty\n1\t=2\n1\t=2")
  expect(screen.getByText(m.warning)).toBeTruthy()
  click(m.download.replace("{format}", "TSV"))
  expect(downloadBlob).toHaveBeenCalledWith(expect.any(Blob), "removed.tsv")
  click(m.clear)
  expect(screen.getByText(m.empty)).toBeTruthy()
})
test("handles a headerless file, empty output, preview limit and failed imports", async () => {
  const upload = setup()
  upload(new File(["a".repeat(limit + 1)], "large.csv"))
  expect(screen.getByRole("alert").textContent).toBe(m.large)
  upload(new File([new Uint8Array([255])], "bad.csv"))
  await screen.findByText(m.fileError)
  upload(new File(["a\tb"], "input.tsv"))
  await screen.findByText(m.onlyHeader)
  click(m.header)
  click(m.removed)
  expect(screen.getByText(m.none)).toBeTruthy()
  click(m.kept)
  click(m.clear)
  click(m.header)
  fireEvent.change(screen.getAllByRole("combobox")[0]!, {
    target: { value: "\t" },
  })
  paste(Array.from({ length: 11 }, (_, i) => String(i)).join("\n"))
  expect(screen.getByText(m.preview)).toBeTruthy()
  expect(screen.getAllByRole("row")).toHaveLength(10)
  paste("a\tb\nc")
  expect(screen.getByRole("alert").textContent).toBe(
    m.uneven.replace("{n}", "2")
  )
  paste('"')
  await waitFor(() =>
    expect(screen.getByRole("alert").textContent).toBe(m.invalid)
  )
})
test("distinguishes decimal commas from tabs and asks before grouping ambiguous columns", () => {
  const tsv = "1,23\t3,44\n1,47\t4,45"
  expect(read(tsv, "")?.format?.delimiter).toBe("\t")
  const source = tsv.replaceAll("\t", ";")
  expect(read(source, "")?.error).toBe("ambiguous")
  expect(read("sep=;\n" + source, "")?.format?.delimiter).toBe(";")
  const rows = read(source, ";")!.records!
  expect(partition(rows, [0], false).kept).toEqual([
    ["1,23", "3,44"],
    ["1,47", "4,45"],
  ])
})
test("keeps keys across corrections and a failed file replacement, resets for a changed header", async () => {
  const upload = setup()
  paste("ID,value\nx,1\nx,2")
  click(m.selected)
  fireEvent.click(screen.getAllByRole("checkbox")[1]!)
  paste("ID,value\nx,1\nx,3")
  expect(screen.getAllByRole("row")).toHaveLength(2)
  upload(new File([new Uint8Array([255])], "bad.csv"))
  await screen.findByText(m.fileError)
  expect(screen.getAllByRole("row")).toHaveLength(2)
  paste("Code,value\nx,1\nx,3")
  expect(screen.getAllByRole("row")).toHaveLength(3)
})
