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
  fireEvent.change(screen.getByRole("textbox"), { target: { value } })
import { pivot, exportsFor, type Options } from "./core/pivot"
const names = ["Market", "Product", "Units"]
function calc(rows: string[][], operation: Options["operation"], column = 1) {
  return pivot(
    [names, ...rows],
    names,
    { row: 0, column, measure: 2, decimal: ".", operation },
    m
  ).table!
}
test("recomputes averages from contributing records and separates blanks from zero", () => {
  const rows = [
    ["X", "a", "2"],
    ["X", "a", "4"],
    ["x", "b", "12"],
    ["x", "a", ""],
  ]
  expect(calc(rows, "average").slice(1)).toEqual([
    ["X", "3", "", "3"],
    ["x", "", "12", "12"],
    ["Total", "3", "12", "6"],
  ])
  expect(calc(rows, "count").at(-1)).toEqual(["Total", "3", "1", "4"])
  rows.push(["X", "a", "-6"])
  expect(calc(rows, "sum")[1]).toEqual(["X", "0", "", "0"])
  expect(calc(rows, "min", -1).at(-1)).toEqual(["Total", "-6"])
  expect(calc(rows, "max", -1).at(-1)).toEqual(["Total", "12"])
})
test("handles literal total labels, empty labels and formula-like content", () => {
  const table = calc(
    [
      ["__proto__", "", "0.1"],
      ["__proto__", "", "0.2"],
      ["Total", "(Blank)", "-2"],
      ["", "=1", ""],
    ],
    "sum"
  )
  expect(table[0]).toEqual([
    "Market / Product",
    "(Blank)*",
    "(Blank)",
    "=1",
    "Total",
  ])
  expect(table.at(-1)).toEqual(["Total*", "0.3", "-2", "", "-1.7"])
  expect(exportsFor(table).csv).toContain("'=1")
  expect(
    exportsFor([
      ["a", "b"],
      ["X\n @f", "-2"],
    ]).tsv
  ).toContain("X\n' @f")
})
const choose = (index: number, value: string) =>
  fireEvent.change(screen.getAllByRole("combobox")[index]!, {
    target: { value },
  })
test("groups a sample, changes dimensions, validates values and downloads CSV", () => {
  setup()
  click(m.example)
  expect(screen.getByText("14")).toBeTruthy()
  choose(1, "1")
  choose(3, "average")
  choose(4, "0")
  expect(screen.getByRole("alert").textContent).toBe(
    m.number.replace("{n}", "2")
  )
  click(m.clear)
  paste("a,b\nx,y\nb")
  expect(screen.getByRole("alert").textContent).toBe(
    m.uneven.replace("{n}", "3")
  )
  paste('a,"')
  expect(screen.getByRole("alert").textContent).toBe(m.invalid)
  paste("a,a\nx,y")
  expect(screen.getByRole("alert").textContent).toBe(m.headers)
  paste("a;b\n=x;5,5")
  choose(0, ";")
  choose(3, "sum")
  choose(5, ",")
  expect(screen.getByText(m.spreadsheet)).toBeTruthy()
  click(m.download)
  expect(downloadBlob).toHaveBeenCalledWith(expect.any(Blob), "pivot-table.csv")
  paste("a;b\n" + Array.from({ length: 101 }, (_, i) => "x;" + i).join("\n"))
  choose(2, "1")
  expect(screen.getByRole("alert").textContent).toBe(m.wide)
})
test("validates file imports and cancels stale reads when pasting", async () => {
  const upload = setup()
  upload(new File(["a".repeat(limit + 1)], "big.csv"))
  expect(screen.getByText(m.large)).toBeTruthy()
  upload(new File([new Uint8Array([255])], "bad.csv"))
  await screen.findByText(m.fileError)
  upload(new File(["a\tb\nx\ty"], "input.tsv"))
  await screen.findByText("input.tsv")
  upload(new File(["a,b\na,2"], "data.csv"))
  await screen.findByText("data.csv")
  click(m.clear)
  upload(new File(["a,b\na,2"], "slow.csv"))
  paste("G,V\nZ,4")
  await waitFor(() => expect(screen.getByText("Z")).toBeTruthy())
})
test("preserves significant whitespace in keys while combining blank labels", () => {
  expect(
    calc(
      [
        [" A", "X", "1"],
        ["A", " X", "2"],
        [" ", "", "3"],
        ["", " ", "4"],
      ],
      "sum"
    )
  ).toEqual([
    ["Market / Product", "X", " X", m.blank, m.total],
    [" A", "1", "", "", "1"],
    ["A", "", "2", "", "2"],
    [m.blank, "", "", "7", "7"],
    [m.total, "1", "2", "7", "10"],
  ])
})
test("suspends export on failed replacement and restores the previous grouping on return", async () => {
  const upload = setup()
  paste("G,V\nX,3\nX,4")
  choose(3, "sum")
  for (const file of [
    new File(["a".repeat(limit + 1)], "large.csv"),
    new File([new Uint8Array([255])], "bad.csv"),
  ]) {
    upload(file)
    await screen.findByText(m.back)
    expect(screen.queryByText(m.download)).toBeNull()
    click(m.back)
    expect(screen.getAllByText("7")).toHaveLength(2)
  }
})
test("starts unrelated pasted data in count mode after trying the sample", () => {
  setup()
  click(m.example)
  paste("A,B,C\nX,Y,Z")
  expect(screen.queryByRole("alert")).toBeNull()
  expect(screen.getAllByText("1")).toHaveLength(2)
})
