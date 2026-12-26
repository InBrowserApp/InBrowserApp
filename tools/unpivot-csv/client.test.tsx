import { renderToString } from "react-dom/server"
import { exportsFor, headers, unpivot } from "./core/unpivot"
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
const records = [
  ["ID", "Store", "Jan", "Feb"],
  ["01", "A", "0", ""],
  ["01", "A", "0", " "],
]
test("repeats identifiers in source order, retaining duplicates, zero and whitespace", () => {
  expect(unpivot(records, [1, 0], " Month ", "Sales", true).table).toEqual([
    ["ID", "Store", "Month", "Sales"],
    ["01", "A", "Jan", "0"],
    ["01", "A", "Jan", "0"],
    ["01", "A", "Feb", " "],
  ])
  expect(unpivot(records, [], "K", "V", false).table).toHaveLength(9)
  expect(unpivot(records, [0, 1], "K", "V", false).table![2]).toEqual([
    "01",
    "A",
    "Feb",
    "",
  ])
})
test("checks header shape, output names and empty selections", () => {
  for (const data of [
    [["x"]],
    [
      ["x", " x "],
      ["1", "2"],
    ],
    [[" "], ["1"]],
  ])
    expect(headers(data)).toBeNull()

  expect(unpivot(records, [0], "ID", "V", false).error).toBe("collision")
  expect(unpivot(records, [0], "K", "  ", false).error).toBe("collision")
  expect(unpivot(records, [0, 1, 2, 3], "K", "V", false).error).toBe("allKept")
  expect(
    unpivot(
      [
        ["ID", "A"],
        ["f", ""],
      ],
      [0],
      "K",
      "V",
      true
    ).error
  ).toBe("none")
})
test("keeps exported headers and attribute labels distinct within each group", () => {
  const data = [
    ["ID", "=foo", "'=foo"],
    ["1", "2", "3"],
  ]
  expect(unpivot(data, [0], "K", "V", false).error).toBe("exportCollision")
  expect(unpivot(data, [1, 2], "K", "V", false).error).toBe("exportCollision")
  expect(unpivot(records, [0], "=foo", "'=foo", false).error).toBe(
    "exportCollision"
  )
  expect(unpivot(data, [1], "K", "V", false).table).toHaveLength(3)
})
test("bounds expansion of long labels and repeated identifier columns", () => {
  const names = Array.from({ length: 100 }, (_, i) => String(i))
  const long = "a".repeat(100000)
  expect(
    unpivot([names, [long, ...names.slice(1)]], [0], "A", "V", false).error
  ).toBe("expanded")
  expect(
    unpivot(
      Array(100).fill(names),
      Array.from({ length: 50 }, (_, i) => i),
      "A",
      "V",
      false
    ).error
  ).toBe("expanded")
})
test("handles quoted records and guards formula-like fields while preserving signed numbers", () => {
  const data = read('ID,"A,B",C\r\n"line\n2","test ""q""",-2', "")!.records!
  const r = unpivot(data, [0], "K", "V", false)
  const out = exportsFor(r.table!)
  expect(out.warning).toBe(false)
  expect(read(out.csv, ",")?.records).toEqual(r.table)
  expect(read(out.tsv, "\t")?.records).toEqual(r.table)
  const safe = exportsFor([["=1", "-2", "+3.5", " \u200b@sum", "a\n+cmd"]])
  expect(safe.warning).toBe(true)
  expect(safe.csv).toBe(`'=1,-2,+3.5,' \u200b@sum,"a\n'+cmd"`)
})
test("updates preview, selection and downloads without stale output", async () => {
  setup()
  click(m.example)
  expect(screen.getAllByRole("row")).toHaveLength(5)
  click(m.skip)
  expect(screen.getAllByRole("row")).toHaveLength(4)
  click(m.download)
  expect(downloadBlob).toHaveBeenCalledWith(expect.any(Blob), "unpivoted.csv")
  const change = (title: string, value: string) =>
    fireEvent.change(screen.getByLabelText(title), { target: { value } })
  change(m.attributeName, "Month")
  change(m.valueName, "Amount")
  screen.getByRole("columnheader", { name: "Month" })
  change(m.valueName, "Month")
  screen.getByText(m.collision)
  expect(screen.queryByText(m.download)).toBeNull()
  click(m.clear)
  paste("A,B\nx")
  screen.getByText(m.uneven.replace("{n}", "2"))
  paste('a,"')
  screen.getByText(m.invalid)
  paste("a,a\n1,2")
  screen.getByText(m.headers)
  paste("id;name;day\n01;A;=1")
  fireEvent.change(screen.getByRole("combobox"), { target: { value: ";" } })
  fireEvent.click(screen.getByRole("checkbox", { name: "name" }))
  screen.getByText(m.warning)
  fireEvent.click(screen.getByRole("checkbox", { name: "name" }))
  fireEvent.click(screen.getByRole("checkbox", { name: "id" }))
  expect(screen.getAllByRole("row")).toHaveLength(4)
})
test("keeps settings through incomplete rows until headers change or input clears", () => {
  setup()
  const source = "ID,Store,Jan,Feb\n1,A,0,\n2,B,3,4"
  paste(source)
  fireEvent.click(screen.getByRole("checkbox", { name: "Store" }))
  click(m.skip)
  const rename = () =>
    fireEvent.change(screen.getByLabelText(m.attributeName), {
      target: { value: "Month" },
    })
  rename()
  paste(source + "\n3,C")
  expect(screen.queryByText(m.download)).toBeNull()
  paste(source + "\n3,C,5,6")
  screen.getByRole("columnheader", { name: "Month" })
  expect(screen.getAllByRole("row")).toHaveLength(6)
  paste(source.replace("Store", "City"))
  screen.getByRole("columnheader", { name: m.attribute })
  rename()
  click(m.clear)
  paste(source.replace("Store", "City"))
  screen.getByRole("columnheader", { name: m.attribute })
})
test("caps the preview and preserves a range pasted before hydration", () => {
  const client = <Tool lang="en" messages={m} />
  const container = document.body.appendChild(document.createElement("div"))
  container.innerHTML = renderToString(client)
  paste("a,b\n" + "x,0\n".repeat(40))
  render(client, { container, hydrate: true })
  screen.getByText(m.preview)
  expect(screen.getAllByRole("row")).toHaveLength(21)
})
test("validates file input and suppresses old downloads on failed replacements", async () => {
  const upload = setup()
  upload(new File([""], "empty.csv"))
  await screen.findByText(m.headers)
  upload(new File(["ID\tA\n1\t2"], "input.tsv"))
  await screen.findByText("input.tsv")
  for (const file of [
    new File(["x".repeat(limit + 1)], "big.csv"),
    new File([new Uint8Array([255])], "bad.csv"),
  ]) {
    upload(file)
    await screen.findByText(m.back)
    expect(screen.queryByText(m.download)).toBeNull()
    click(m.back)
    screen.getByText(m.download)
  }
  click(m.clear)
  upload(new File(["a,b\na,2"], "slow.csv"))
  paste("G,V\nZ,4")
  await waitFor(() => expect(screen.getByText("Z")).toBeTruthy())
})
