import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import initSqlJs from "sql.js"
import { parseCards, limit } from "./core/cards"
import { database } from "./core/database"
import { build } from "./core/package"
import Tool from "./client"
import m from "./messages/en.json"
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
vi.mock("./core/package", () => ({ build: vi.fn() }))
afterEach(cleanup)
test("parses quoted and multiline fields, optional headings and tab-separated columns", () => {
  expect(
    parseCards('\uFEFFFront,Back\n\n"Paris, France","a\nb"\n', true)?.cards
  ).toEqual([["Paris, France", "a\nb"]])
  expect(parseCards("東京\tTokyo", false)?.cards).toEqual([["東京", "Tokyo"]])
  expect(parseCards("Front,Back", true)).toBeNull()
  expect(parseCards("  ", false)).toBeNull()
})
test("reports the failing logical record and rejects malformed or oversized data", () => {
  for (const row of ["single", "x,", "a,b,c", "\u200B ,back", "a,\x1f"]) {
    expect(parseCards("f,b\n1,2\n" + row, true)).toEqual({
      error: "pair",
      record: 3,
    })
  }
  expect(parseCards('"unclosed', false)?.error).toBe("invalid")
  for (const data of [
    "x".repeat(limit + 1),
    "文".repeat(limit),
    "a,b\n".repeat(5001),
  ])
    expect(parseCards(data, false)?.error).toBe("large")
})
test("database links one card per note and escapes markup and media references", async () => {
  const SQL = await initSqlJs()
  const data = database(SQL, "Languages", [
    ["A&B", "<b>\n[sound:x.mp3]"],
    ["A&B", "別"],
  ])
  const db = new SQL.Database(data)
  try {
    expect(
      db.exec(
        "select flds,due from cards join notes on nid=notes.id order by due"
      )[0]?.values
    ).toEqual([
      ["A&amp;B\x1f&lt;b&gt;<br>&#91;sound:x.mp3]", 1],
      ["A&amp;B\x1f別", 2],
    ])
    expect(
      db.exec("select count(distinct guid) from notes")[0]?.values
    ).toEqual([[2]])
  } finally {
    db.close()
  }
})
test("preview navigation, headers, validation and retry after a failed export", async () => {
  render(<Tool lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const edit = (label: string, value: string) =>
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  click(m.example)
  click(m.next)
  screen.getByText("56")
  click(m.previous)
  click(m.clear)
  edit(m.input, "only")
  screen.getByRole("alert")
  edit(m.input, "F,B\nx,y")
  fireEvent.click(screen.getByRole("checkbox"))
  screen.getByText("x")
  edit(m.deck, "x:y")
  screen.getByText(m.nameError)
  edit(m.deck, "Study")
  vi.mocked(build)
    .mockRejectedValueOnce(new Error())
    .mockResolvedValueOnce(new Blob())
  click(m.download)
  await screen.findByText(m.failed)
  click(m.download)
  await waitFor(() =>
    expect(downloadBlob).toHaveBeenCalledWith(
      expect.any(Blob),
      "anki-deck.apkg"
    )
  )
  expect(build).toHaveBeenCalledWith("Study", [["x", "y"]])
})
test("rejects oversized and non-UTF8 files, then reads a replacement", async () => {
  const { container } = render(<Tool lang="en" messages={m} />)
  const open = (bytes: Uint8Array) =>
    fireEvent.change(container.querySelector("input")!, {
      target: {
        files: [{ size: bytes.length, arrayBuffer: async () => bytes.buffer }],
      },
    })
  open(new Uint8Array(limit + 1))
  expect(screen.getByRole("alert").textContent).toBe(m.large)
  open(new Uint8Array([255]))
  await screen.findByText(m.fileError)
  open(new TextEncoder().encode(m.sample))
  await screen.findByText(m.count.replace("{n}", "3"))
})

test("prefers spreadsheet columns over commas inside cells", () => {
  expect(
    parseCards("Paris, France\tEurope\nOsaka, Japan\tAsia", false)?.cards
  ).toEqual([
    ["Paris, France", "Europe"],
    ["Osaka, Japan", "Asia"],
  ])
  expect(parseCards('"A\tB",C', false)?.cards).toEqual([["A\tB", "C"]])
})
test("honors file delimiters and ignores other punctuation", () => {
  const tsv = 'A\tParis, France\nB\t12" screen, laptop'
  for (const file of ["", "cards.TSV"])
    expect(parseCards(tsv, false, file)?.cards).toEqual([
      ["A", "Paris, France"],
      ["B", '12" screen, laptop'],
    ])
  expect(parseCards('Say "hello", please\tGreeting', false)?.cards).toEqual([
    ['Say "hello", please', "Greeting"],
  ])
  expect(parseCards("France,Paris|Lyon|Nice", false)?.cards).toEqual([
    ["France", "Paris|Lyon|Nice"],
  ])
  expect(parseCards("A,one;two;three", false)?.cards).toEqual([
    ["A", "one;two;three"],
  ])
  expect(parseCards("sep=;\nA;one,two", false, "list.csv")?.cards).toEqual([
    ["A", "one,two"],
  ])
  expect(parseCards('A,"one\ttwo"', false, "list.csv")?.cards).toEqual([
    ["A", "one\ttwo"],
  ])
  expect(parseCards("A\tB\tC,D", false)?.error).toBe("pair")
})
test("replacing a whole file resets its delimiter and header", async () => {
  const { container } = render(<Tool lang="en" messages={m} />)
  const input = screen.getByLabelText(m.input) as HTMLTextAreaElement
  const file = {
    name: "list.csv",
    size: 10,
    arrayBuffer: async () => new TextEncoder().encode("X,Y\r\nA,B").buffer,
  }
  fireEvent.change(container.querySelector("input")!, {
    target: { files: [file] },
  })
  await screen.findByText("X")
  const header = screen.getByRole("checkbox") as HTMLInputElement
  fireEvent.click(header)
  input.setSelectionRange(1, 2)
  const paste = () =>
    fireEvent.paste(input, {
      clipboardData: { getData: () => "Paris, France\tEurope" },
    })
  paste()
  expect(header.checked).toBe(true)
  input.select()
  paste()
  expect(header.checked).toBe(false)
  screen.getByText("Paris, France")
  screen.getByText("Europe")
  fireEvent.click(header)
  fireEvent.change(input, { target: { value: "" } })
  expect(header.checked).toBe(false)
})
