import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Tool from "./client"
import { compare, limit, parse } from "./core/check"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

test("checks structure and simple tokens without treating translated text as a change", () => {
  const source = JSON.parse(
    '{"menu.save":"Save","menu":{"save":"Save"},"__proto__":"x","arr":["Hi","{0}",null],"ok":"{{ name }} {count}","dup":"{a}{a}"}'
  )
  const target = JSON.parse(
    '{"menu.save":"Enregistrer","menu":{},"constructor":"y","arr":["  ","{{0}}",{}],"ok":"{count} {{name}}","dup":"{a}"}'
  )
  expect(compare(source, target)).toEqual([
    { category: "missing", path: '$["menu"]["save"]' },
    { category: "missing", path: '$["__proto__"]' },
    { category: "empty", path: '$["arr"][0]' },
    { category: "tokens", path: '$["arr"][1]', detail: "{0} → {{0}}" },
    { category: "type", path: '$["arr"][2]', detail: "null → object" },
    { category: "tokens", path: '$["dup"]', detail: "{a} {a} → {a}" },
    { category: "extra", path: '$["constructor"]' },
  ])
  expect(
    compare(
      { 'a"b': {}, list: [1], empty: null, num: 1 },
      { list: {}, empty: null, num: 2 }
    )
  ).toEqual([
    { category: "missing", path: '$["a\\"b"]' },
    { category: "type", path: '$["list"]', detail: "array → object" },
  ])
  expect(
    compare({ a: "x", b: "{n}" }, { a: "{name}", b: "nombre" })?.map(
      (r) => r.detail
    )
  ).toEqual(["∅ → {name}", "{n} → ∅"])
})

test("rejects collisions, malformed objects and oversized inputs or expanded paths", () => {
  expect(parse('{"a":1,"\\u0061":2}').error).toBe("duplicate")
  for (const text of ["[]", "{", '{"x":1,}', "{/* comment */}"])
    expect(parse(text).error).toBe("invalid")
  expect(parse('{"a":[' + "[".repeat(64)).error).toBe("large")
  expect(parse("0".repeat(limit + 1)).error).toBe("large")
  expect(parse("é".repeat(limit)).error).toBe("large")
  expect(parse('{"a":[]}').data).toEqual({ a: [] })
  const name = "x".repeat(3000)
  const longPaths = { [name]: Array(800).fill("hi") }
  expect(compare(longPaths, longPaths)).toEqual([])
  expect(compare(longPaths, { [name]: [] })).toBeUndefined()
})

test("filters the example, recovers from invalid input and clears both panels", () => {
  render(<Tool messages={m} />)
  fireEvent.click(screen.getByRole("button", { name: m.example }))
  fireEvent.click(screen.getByRole("button", { name: m.missing + " · 1" }))
  expect(screen.getByText('$["menu"]["save"]')).toBeTruthy()
  expect(screen.queryByText('$["greeting"]')).toBeNull()
  const target = screen.getByRole("textbox", { name: m.target })
  fireEvent.change(target, { target: { value: "{" } })
  expect(screen.getByText(m.invalid)).toBeTruthy()
  fireEvent.change(target, {
    target: {
      value: (
        screen.getByRole("textbox", { name: m.source }) as HTMLTextAreaElement
      ).value,
    },
  })
  expect(screen.getByText(m.clean)).toBeTruthy()
  fireEvent.click(screen.getByRole("button", { name: m.clear }))
  expect(target).toHaveProperty("value", "")
})

test("escapes direction controls and line separators in a report path", () => {
  expect(compare({ "a\u202eb\u2028c": "x" }, {})).toEqual([
    { category: "missing", path: '$["a\\u202eb\\u2028c"]' },
  ])
})
test("copies all matches and paginates without mixing filters", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Tool messages={m} />)
  const change = (label: string, value: unknown) =>
    fireEvent.change(screen.getByRole("textbox", { name: label }), {
      target: { value: JSON.stringify(value) },
    })
  change(m.source, { list: Array(61).fill("message") })
  change(m.target, { list: [], other: true })
  fireEvent.click(screen.getByRole("button", { name: m.missing + " · 61" }))
  expect(screen.getAllByRole("listitem")).toHaveLength(50)
  fireEvent.click(screen.getByRole("button", { name: m.copy }))
  expect(await screen.findByText(m.copied)).toBeTruthy()
  const copied = writeText.mock.calls[0]![0]
  expect(copied.split("\n")).toHaveLength(61)
  expect(copied).toContain('$["list"][60]')
  expect(copied).not.toContain("other")
  fireEvent.click(screen.getByRole("button", { name: m.more }))
  expect(screen.getAllByRole("listitem")).toHaveLength(61)
  change(m.target, { list: Array(61).fill("ok"), other: true })
  expect(screen.getAllByRole("listitem")).toHaveLength(1)
  change(m.target, { list: [], other: true })
  expect(screen.getAllByRole("listitem")).toHaveLength(50)
  expect(
    screen
      .getByRole("button", { name: m.all + " · 62" })
      .getAttribute("aria-pressed")
  ).toBe("true")
  expect(screen.getByText(m.copy)).toBeTruthy()
})
test("rejects blank, malformed UTF-8 and large files and recovers with a new selection", async () => {
  const { container } = render(<Tool messages={m} />)
  const open = (file: File) =>
    fireEvent.change(container.querySelector("input")!, {
      target: { files: [file] },
    })
  open(new File([" "], "empty.json"))
  expect(await screen.findByText(m.invalid)).toBeTruthy()
  open(new File([new Uint8Array([255])], "bad.json"))
  expect(await screen.findByText(m.fileError)).toBeTruthy()
  open(new File(["x".repeat(limit + 1)], "large.json"))
  expect(screen.getByText(m.large)).toBeTruthy()
  open(new File(['{"x":"hi"}'], "ok.json"))
  expect(await screen.findByDisplayValue('{"x":"hi"}')).toBeTruthy()
  expect(screen.queryByRole("status")).toBeNull()
})
test("reports excessive path expansion without rendering a partial list", () => {
  render(<Tool messages={m} />)
  const name = "x".repeat(3000)
  fireEvent.change(screen.getByRole("textbox", { name: m.source }), {
    target: { value: JSON.stringify({ [name]: Array(800).fill("x") }) },
  })
  fireEvent.change(screen.getByRole("textbox", { name: m.target }), {
    target: { value: JSON.stringify({ [name]: [] }) },
  })
  expect(screen.getByRole("alert").textContent).toBe(m.overflow)
})

test("does not match a substring inside unbalanced or excessive braces", () => {
  for (const [left, right] of [
    ["{name}", "{{name}"],
    ["{name}", "{name}}"],
    ["{{name}}", "{{{name}}}"],
  ] as const) {
    expect(compare({ a: left }, { a: right })).toEqual([
      { path: '$["a"]', category: "tokens", detail: left + " → ∅" },
    ])
  }
  expect(compare({ a: "{a}{{b}}{0}" }, { a: "{0}{{b}}{a}" })).toEqual([])
})
test("accepts a leading BOM but only JSON whitespace, and flags invisible translations", () => {
  expect(parse("\uFEFF \r\n{}\t").data).toEqual({})
  expect(parse("\u00a0{}").error).toBe("invalid")
  expect(parse("{}\u000b").error).toBe("invalid")
  expect(
    compare({ a: "Save", b: "\u200b" }, { a: "\u200b\u202e", b: "" })
  ).toEqual([{ category: "empty", path: '$["a"]' }])
})
