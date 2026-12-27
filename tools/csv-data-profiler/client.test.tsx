import { renderToString } from "react-dom/server"
import { afterEach, expect, test, vi } from "vitest"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { profile, report } from "./core/profile"
import { limit, read } from "@tool/csv-duplicate-remover/read"
import Tool from "./client"
import m from "./messages/en.json"
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(cleanup)
test("keeps exact text, counts blanks and orders ties by first appearance", () => {
  const rows = read(
    'id,id,\r\n01,"a\nb",\r\n\r\n1,c,\r\n01,"a\nb",\r\n ,C,\r\n,,',
    ","
  )!.records!
  const { columns, rows: n } = profile(rows, true)
  expect(n).toBe(5)
  expect(columns).toEqual([
    {
      label: "id",
      blanks: 1,
      distinct: 3,
      once: 2,
      top: [
        ["01", 2],
        ["1", 1],
        [" ", 1],
      ],
    },
    {
      label: "id",
      blanks: 1,
      distinct: 3,
      once: 2,
      top: [
        ["a\nb", 2],
        ["c", 1],
        ["C", 1],
      ],
    },
    { label: "", blanks: 5, distinct: 0, once: 0, top: [] },
  ])
  expect(
    profile(
      ["a", "b", "c", "d", "e", "f"].map((x) => [x]),
      false
    ).columns[0]!.top
  ).toHaveLength(5)
})
test("reports counts without data and protects formula-like headings", () => {
  const csv = report(
    profile(
      [
        ["=1+1", "\t＠x", "a,b\nc"],
        ["private", "1", ""],
      ],
      true
    ),
    ["#", "Name", "Rows", "Empty", "Distinct", "Once"]
  )
  expect(csv).toBe(
    "#,Name,Rows,Empty,Distinct,Once\r\n1,'=1+1,1,0,1,1\r\n2,' ＠x,1,0,1,1\r\n3,\"a,b c\",1,1,0,0\r\n"
  )
})
test("protects hidden formula prefixes and semicolon-delimited imports", () => {
  const csv = report(
    profile(
      [
        ["foo;=1+1;bar", "\u200b＠value", "a;b"],
        ["x", "y", "z"],
      ],
      true
    ),
    ["#", "Name", "Rows", "Empty", "Distinct", "Once"]
  )
  expect(
    read(csv, ",")
      ?.records?.slice(1)
      .map((row) => row[1])
  ).toEqual(["foo;'=1+1;bar", "'\u200b＠value", "a;b"])
})
function click(name: string) {
  fireEvent.click(screen.getByRole("button", { name }))
}
test("downloads a summary and recovers from an uneven row, ambiguous separator or header only", async () => {
  render(<Tool lang="en" messages={m} />)
  click(m.example)
  const input = screen.getByRole<HTMLTextAreaElement>("textbox")
  expect(input.selectionEnd).toBe(input.value.length)
  expect(input.selectionStart).toBe(0)
  click(m.download)
  const [file, name] = vi.mocked(downloadBlob).mock.calls.at(-1)!
  expect(name).toBe("column-summary.csv")
  expect(await file.text()).toContain("1,ID,4,1,2,1")
  click(m.clear)
  const paste = (value: string) =>
    fireEvent.change(screen.getByRole("textbox"), { target: { value } })
  paste("id,item")
  screen.getByText(m.onlyHeader)
  fireEvent.click(screen.getByRole("checkbox"))
  screen.getByText("Column 1")
  paste("id,item\n1")
  screen.getByText(m.uneven.replace("{n}", "2"))
  paste("a,b;c\n1,2;3")
  screen.getByText(m.ambiguous)
  fireEvent.change(screen.getByRole("combobox"), { target: { value: ";" } })
  screen.getByText(m.summary)
  paste("a;\nb;")
  screen.getByText(m.none)
})
test("hides stale results for unreadable files and restores previous input", async () => {
  const { container } = render(<Tool lang="en" messages={m} />)
  const load = (file: File) =>
    fireEvent.change(container.querySelector("input[type=file]")!, {
      target: { files: [file] },
    })
  click(m.example)
  load(new File([new Uint8Array(limit + 1)], "large.csv"))
  screen.getByText(m.large)
  expect(screen.queryByText(m.download)).toBeNull()
  click(m.back)
  screen.getByText(m.download)
  for (const data of [
    new Uint8Array([255]),
    "a\0",
    "",
    "\uFEFFsep=;\r\n\r\n",
  ]) {
    load(new File([data], "bad.csv"))
    await screen.findByText(m.fileError)
    click(m.back)
  }
  for (const name of ["ok.csv", "ok.tsv"]) {
    load(new File(["x\ty\n1\t2"], name))
    await screen.findByText(name)
    screen.getByText(m.summary)
  }
  click(m.clear)
  const input = screen.getByRole("textbox")
  expect(document.activeElement).toBe(input)
  fireEvent.change(input, { target: { value: "id,title\n001" } })
  load(new File([new Uint8Array([255])], "bad.csv"))
  await screen.findByText(m.fileError)
  expect(screen.getAllByRole("alert")).toHaveLength(1)
  click(m.back)
  screen.getByText(m.uneven.replace("{n}", "2"))
})
test("profiles data pasted before hydration", () => {
  const ui = <Tool lang="en" messages={m} />
  const container = document.body.appendChild(document.createElement("div"))
  container.innerHTML = renderToString(ui)
  fireEvent.change(screen.getByLabelText(m.input), {
    target: { value: "id\n001\n001" },
  })
  render(ui, { container, hydrate: true })
  screen.getByText('"001"')
})

test("treats whitespace as data and skips only blank records", async () => {
  const { container } = render(<Tool lang="en" messages={m} />)
  for (const value of ["\n\n", "sep=,\n\n"]) {
    fireEvent.change(screen.getByRole("textbox"), { target: { value } })
    screen.getByText(m.empty)
  }
  for (const [name, value] of [
    ["empty.tsv", "\t\n\t\n"],
    ["spaces.csv", " \n  \n"],
  ] as const) {
    fireEvent.change(screen.getByRole("textbox"), { target: { value } })
    const summary = screen.getAllByRole("group").map((x) => x.textContent)
    fireEvent.change(container.querySelector("input[type=file]")!, {
      target: { files: [new File([value], name)] },
    })
    await screen.findByText(name)
    expect(screen.getAllByRole("group").map((x) => x.textContent)).toEqual(
      summary
    )
    click(m.clear)
  }
})
