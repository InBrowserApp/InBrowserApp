import { renderToString } from "react-dom/server"
import { exportsFor } from "@tool/unpivot-csv/table"
import { redact } from "./core/redact"
import { read } from "@tool/csv-duplicate-remover/read"
import {
  cleanup,
  render,
  screen,
  fireEvent,
  waitFor,
} from "@testing-library/react"
import { afterEach, test, expect, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { limit } from "@tool/csv-duplicate-remover/read"
import Tool from "./client"
import m from "./messages/en.json"
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(cleanup)
function setup() {
  const view = render(<Tool lang="en" messages={m} />)
  return (file: File) =>
    fireEvent.change(view.container.querySelector("input")!, {
      target: { files: [file] },
    })
}
const click = (label: string) => fireEvent.click(screen.getByText(label))
const paste = (value: string) =>
  fireEvent.change(screen.getByLabelText(m.input), { target: { value } })
const choose = (name: string, value: string) =>
  fireEvent.change(screen.getByRole("combobox", { name }), {
    target: { value },
  })
test("keeps exact matches together without reusing source identifiers", () => {
  const input = [
    ["Name", "Email", "ID", "Note"],
    ["a", "A", "a", ""],
    ["A", "B", "a", " "],
    ["a", "A", "a ", "x"],
    ["ID-1-1", "C", "", "x"],
  ]
  expect(
    redact(input, { 0: "alias", 1: "remove", 2: "alias", 3: "mask" }).table
  ).toEqual([
    ["Name", "ID", "Note"],
    ["ID-1-2", "ID-3-1", ""],
    ["ID-1-3", "ID-3-1", "***"],
    ["ID-1-2", "ID-3-2", "***"],
    ["ID-1-4", "", "***"],
  ])
  expect(redact([["A"], [""], ["***"]], { 0: "mask" }).error).toBe("none")
})
test("exports quoted fields safely, retaining signed numbers", () => {
  const input = read(
    'User,Extra,Amount,Note\nAlice,"a,b",-2,"a\n=1"\nBob,ok,+0.5,@cmd',
    ","
  )!.records!
  const out = exportsFor(redact(input, { 0: "remove" }).table!)
  expect(out.warning).toBe(true)
  for (const [value, sep] of [
    [out.csv, ","],
    [out.tsv, "\t"],
  ] as const)
    expect(read(value, sep)?.records).toEqual([
      ["Extra", "Amount", "Note"],
      ["a,b", "-2", "a\n'=1"],
      ["ok", "+0.5", "'@cmd"],
    ])
})
test("previews only changes and resets on new input or separator", async () => {
  setup()
  click(m.example)
  expect(screen.getAllByRole("row")).toHaveLength(4)
  expect(screen.getAllByText("ID-1-1")).toHaveLength(2)
  expect(screen.queryByRole("columnheader", { name: m.email })).toBeNull()
  click(m.download)
  expect(downloadBlob).toHaveBeenCalledWith(expect.any(Blob), "redacted.csv")
  click(m.clear)
  paste("A;B\nx;=1")
  screen.getByText(m.none)
  choose("A", "mask")
  screen.getByText(m.warning)
  const write = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue()
  try {
    click(m.copy)
    await screen.findByText(m.copied)
    expect(write).toHaveBeenCalledWith("A\tB\r\n***\t'=1")
  } finally {
    write.mockRestore()
  }
  choose("A", "remove")
  choose("B", "remove")
  screen.getByText(m.allRemoved)
  expect(screen.queryByText(m.copy)).toBeNull()
  choose("B", "keep")
  fireEvent.change(screen.getAllByRole("combobox")[0]!, {
    target: { value: ";" },
  })
  screen.getByText(m.none)
  choose("B", "mask")
  paste("A;B\ny;z")
  expect(screen.queryByText(m.download)).toBeNull()
})
test("recovers from missing headers, nulls, broken quoting and uneven records", () => {
  setup()
  for (const input of ["a\0,b\n1,2", 'a,"']) {
    paste(input)
    screen.getByText(m.invalid)
  }
  paste("A,B\n1")
  screen.getByText(m.uneven.replace("{n}", "2"))
  paste("A,A\n1,2")
  screen.getByText(m.headers)
  paste("A|B,C\na|b,c")
  screen.getByText(m.ambiguous)
})
test("keeps pasted data across hydration and limits the preview to 20 records", () => {
  const client = <Tool lang="en" messages={m} />
  const container = document.body.appendChild(document.createElement("div"))
  container.innerHTML = renderToString(client)
  paste("Name,Date\n" + "Amy,1\n".repeat(25))
  render(client, { container, hydrate: true })
  choose("Name", "alias")
  screen.getByText(m.preview)
  expect(screen.getAllByRole("row")).toHaveLength(21)
})
test("checks files, suppresses stale exports and cancels an interrupted import", async () => {
  const upload = setup()
  upload(new File([""], "empty.csv"))
  await screen.findByText(m.fileError)
  click(m.clear)
  upload(new File(["ID\tPrice\nA\t4"], "private.tsv"))
  await screen.findByText("private.tsv")
  choose("ID", "mask")
  for (const file of [
    new File(["x".repeat(limit + 1)], "large.csv"),
    new File([new Uint8Array([255])], "bad.csv"),
    new File(["a\0b"], "nul.csv"),
  ]) {
    upload(file)
    await screen.findByText(m.back)
    expect(screen.queryByText(m.download)).toBeNull()
    click(m.back)
    screen.getByText(m.download)
  }
  upload(new File(["A,B\n2,3"], "next.csv"))
  await screen.findByText("next.csv")
  screen.getByText(m.none)
  click(m.clear)
  upload(new File(["X,Y\n1,2"], "slow.csv"))
  paste("A,B\n1,2")
  await waitFor(() => expect(screen.getByText(m.none)).toBeTruthy())
})
test("checks retained headers after formula protection", () => {
  setup()
  paste("+Phone,'+Phone,Name\n100,200,Sue")
  choose("Name", "mask")
  screen.getByText(m.exportCollision)
  expect(screen.queryByText(m.download)).toBeNull()
  choose("+Phone", "remove")
  screen.getByText(m.download)
})
test("recovers pasted rules after invalid replacements and accepts a corrected separator", async () => {
  const upload = setup()
  click(m.example)
  upload(new File(["A,A\n1,2"], "duplicates.csv"))
  await screen.findByText(m.headers)
  expect(screen.queryByText(m.download)).toBeNull()
  click(m.back)
  expect(screen.getAllByText("ID-1-1")).toHaveLength(2)
  upload(new File(["A,B|C\nx,y|z"], "ambiguous.csv"))
  await screen.findByText(m.ambiguous)
  fireEvent.change(screen.getByRole("combobox"), { target: { value: "|" } })
  screen.getByText(m.none)
  choose("C", "remove")
  screen.getByText(m.download)
})
