// @vitest-environment jsdom

import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, beforeEach, expect, it, vi } from "vitest"
import CsvToSqlInsert from "./client"
import type { ConversionResult } from "./core/convert"
import m from "./messages/en.json"

class TestWorker {
  static latest: TestWorker
  onmessage?: (message: { data: ConversionResult }) => void
  onerror?: () => void
  postMessage = vi.fn()
  terminate = vi.fn()
  constructor() {
    TestWorker.latest = this
  }
}

beforeEach(() => vi.stubGlobal("Worker", TestWorker))
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  Reflect.deleteProperty(navigator, "clipboard")
})

function setup() {
  render(<CsvToSqlInsert messages={m} lang="en" />)
  const button = (name: string) =>
    screen.getByRole<HTMLButtonElement>("button", { name })
  const input = screen.getByRole<HTMLTextAreaElement>("textbox", {
    name: m.input,
  })
  const convert = () => fireEvent.click(button(m.convert))
  const respond = (data: ConversionResult) =>
    act(() => TestWorker.latest.onmessage?.({ data }))
  return { button, input, convert, respond }
}

it("loads the example and passes settings and current source to the worker", () => {
  const { button, input, convert, respond } = setup()
  expect(button(m.convert).disabled).toBe(true)
  fireEvent.click(button(m.example))
  expect(input.value).toContain("0012,Amina")
  fireEvent.change(screen.getByRole("combobox", { name: m.dialect }), {
    target: { value: "postgresql" },
  })
  fireEvent.change(screen.getByRole("textbox", { name: m.table }), {
    target: { value: "sales" },
  })
  convert()
  expect(screen.getByRole("status").textContent).toBe(m.working)
  expect(button(m.convert).getAttribute("aria-disabled")).toBe("true")
  const active = TestWorker.latest
  convert()
  expect(TestWorker.latest).toBe(active)
  expect(TestWorker.latest.postMessage).toHaveBeenCalledWith({
    source: input.value,
    filename: "",
    options: expect.objectContaining({ table: "sales", dialect: "postgresql" }),
  })
  respond({
    kind: "success",
    sql: "INSERT INTO sales VALUES ('0012');\n",
    rows: 1,
    columns: 3,
  })
  expect(screen.getByRole("status").textContent).toBe("Records 1 · Columns 3")
  expect(
    screen.getByRole<HTMLTextAreaElement>("textbox", { name: m.output }).value
  ).toContain("'0012'")
  fireEvent.click(button(m.clear))
  expect(input.value).toBe("")
  expect(screen.getByRole("status").textContent).toBe(m.emptyOutput)
})

it("shows localized record details and discards stale worker responses after edits", () => {
  const { button, input, convert, respond } = setup()
  fireEvent.click(button(m.example))
  convert()
  respond({ kind: "wrongWidth", row: 4, actual: 1, expected: 3 })
  expect(screen.getByRole("alert").textContent).toBe(
    "Field count for record 4 is 1. Expected 3."
  )
  convert()
  const working = TestWorker.latest
  fireEvent.change(input, { target: { value: "sku\n123" } })
  expect(working.terminate).toHaveBeenCalled()
  act(() => working.onmessage?.({ data: { kind: "noRecords" } }))
  expect(screen.queryByRole("alert")).toBeNull()
  convert()
  act(() => TestWorker.latest.onerror?.())
  expect(screen.getByRole("alert").textContent).toBe(m.failed)
})

it("applies the advanced options to the next conversion", () => {
  const { button, convert } = setup()
  fireEvent.click(button(m.example))
  fireEvent.click(screen.getByText(m.options))
  fireEvent.change(screen.getByRole("textbox", { name: m.schema }), {
    target: { value: "archive" },
  })
  fireEvent.change(screen.getByRole("combobox", { name: m.delimiter }), {
    target: { value: ";" },
  })
  fireEvent.click(screen.getByRole("checkbox", { name: m.header }))
  fireEvent.click(screen.getByRole("checkbox", { name: m.emptyAsNull }))
  convert()
  expect(TestWorker.latest.postMessage).toHaveBeenCalledWith({
    source: expect.any(String),
    filename: "",
    options: expect.objectContaining({
      schema: "archive",
      delimiter: ";",
      header: false,
      emptyAsNull: true,
    }),
  })
})

it("copies the full SQL when only part of the file is previewed", async () => {
  const { button, input, convert, respond } = setup()
  const writeText = vi.fn().mockResolvedValue(undefined)
  Object.defineProperty(navigator, "clipboard", {
    value: { writeText },
    configurable: true,
  })
  fireEvent.change(input, { target: { value: "sku\n123" } })
  convert()
  const sql = "INSERT INTO inventory VALUES ('" + "a".repeat(36_000) + "');\n"
  respond({ kind: "success", sql, columns: 1, rows: 1 })
  expect(
    screen.getByRole<HTMLTextAreaElement>("textbox", { name: m.output }).value
  ).toHaveLength(32_000)
  expect(screen.getByText(m.preview)).toBeTruthy()
  fireEvent.click(button(m.copy))
  await screen.findByRole("button", { name: m.copied })
  expect(writeText).toHaveBeenCalledWith(sql)
})
