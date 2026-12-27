import { cleanup, render, fireEvent, screen } from "@testing-library/react"
import { test, expect, afterEach, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { sortJson, limit } from "./sort"
import Tool from "./client"
import m from "./messages/en.json"
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(cleanup)

const sort = (json: string) => sortJson(json, false)
test("sorts decoded names at every level while retaining tokens and array order", () => {
  const source = String.raw`{"2":[{"z":1e500,"a":-0},null,{},[]],"10":"\u0041","__proto__":1.2300,"\u0042":9007199254740993}`
  expect(sort(source).text).toBe(String.raw`{
  "10": "\u0041",
  "2": [
    {
      "a": -0,
      "z": 1e500
    },
    null,
    {},
    []
  ],
  "\u0042": 9007199254740993,
  "__proto__": 1.2300
}`)
  expect(sortJson('[{"a":false,"Z":true},2]', true).text).toBe(
    '[\n  {\n    "a": false,\n    "Z": true\n  },\n  2\n]'
  )
  expect(sort(" -0.00 ").text).toBe("-0.00")
  expect(sort(" ")).toEqual({})
})
test("rejects ambiguous keys and invalid JSON", () => {
  expect(sort(String.raw`{"a":1,"\u0061":2}`).error).toBe("duplicate")
  for (const s of [
    '{"a":1,}',
    "//x\n[]",
    "[1 2]",
    '{"x":01}',
    "null true",
    '{"x":1e}',
    "[",
  ])
    expect(sort(s).error).toBe("invalid")
})
test("limits nesting, input bytes, value count and indentation expansion", () => {
  const nest = (n: number, v: string) => "[".repeat(n) + v + "]".repeat(n)
  expect(sort(nest(64, "0")).text).toBeTruthy()
  for (const source of [
    " ".repeat(limit + 1),
    "é".repeat(limit / 2 + 1),
    nest(65, "0"),
    JSON.stringify(Array(50000).fill(1)),
    nest(61, JSON.stringify(Array(20000).fill(0))),
    nest(30, JSON.stringify(Array(24000).fill("界".repeat(10)))),
  ])
    expect(sort(source).error).toBe("large")
})
const click = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }))

test("changes order, downloads the result and clears stale output", () => {
  render(<Tool messages={m} />)
  click(m.example)
  const output = screen.getByLabelText<HTMLTextAreaElement>(m.output)
  expect(output.value).toContain("9007199254740993")
  click(m.descending)
  expect(output.value.startsWith('{\n  "version"')).toBe(true)
  click(m.download)
  expect(downloadBlob).toHaveBeenCalledWith(expect.any(Blob), "sorted.json")
  click(m.clear)
  expect(output.value).toBe("")
  fireEvent.change(screen.getByLabelText(m.input), { target: { value: "{" } })
  screen.getByText(m.invalid)
})
test("cancels pending imports and prevents stale downloads", async () => {
  const view = render(<Tool messages={m} />)
  function open(file: File) {
    fireEvent.change(view.container.querySelector("input[type=file]")!, {
      target: { files: [file] },
    })
  }
  open(new File(['{"x":1}'], "a.json"))
  await screen.findByDisplayValue('{"x":1}')
  open(new File(["a".repeat(limit + 1)], "b.json"))
  screen.getByText(m.large)
  expect(
    screen.getByRole("button", { name: m.download }).hasAttribute("disabled")
  ).toBe(true)
  open(new File([new Uint8Array([255])], "bad.json"))
  await screen.findByText(m.fileError)
  expect(screen.getByLabelText(m.input).getAttribute("aria-invalid")).toBe(
    "false"
  )
  click(m.ascending)
  expect(screen.getByLabelText<HTMLTextAreaElement>(m.output).value).toBe(
    '{\n  "x": 1\n}'
  )
  open(new File(["[]"], "c.json"))
  click(m.descending)
  screen.getByText(m.reading)
  fireEvent.change(screen.getByLabelText(m.input), {
    target: { value: '{"a":2}' },
  })
  await screen.findByDisplayValue('{"a":2}')
})
