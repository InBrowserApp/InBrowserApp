import { cleanup, render, fireEvent, screen } from "@testing-library/react"
import { test, expect, afterEach, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { convert, limit } from "./core/convert"
import Tool from "./client"
import m from "./messages/en.json"
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(cleanup)
const flatten = (text: string) => convert(text, false)
const restore = (text: string) => convert(text, true)
test("keeps arbitrary property names, number tokens and empty containers", () => {
  const text =
    '[{"a.b":1,"a":{"b":2.400},"0":null,"":[[],{}],"__proto__":{"x":900719925474099312345},"constructor":false,"x[y]":1e500}]'
  const flat = flatten(text).text!
  expect(JSON.parse(flat)).toMatchObject({
    '[0]["a.b"]': 1,
    "[0].0": null,
    '[0][""][0]': [],
  })
  const nested = restore(flat).text!
  expect(JSON.parse(nested)).toEqual(JSON.parse(text))
  expect(nested).toContain("900719925474099312345")
  expect(nested).toContain("2.400")
  expect(nested).toContain("1e500")
  for (const empty of ["[]", "{}"])
    expect(restore(flatten(empty).text!).text).toBe(empty)
})
test("orders shuffled array entries by index, including object elements", () => {
  expect(
    JSON.parse(restore('{"[1].name":"b","[0].name":"a","[1].id":1}').text!)
  ).toEqual([{ name: "a" }, { name: "b", id: 1 }])
})
test("rejects malformed JSON and duplicate decoded keys", () => {
  for (const t of ['{"a":0,"\\u0061":1}', "[1,]", "{/*x*/}", "{", '{"a":01}'])
    expect(flatten(t).error).toBe("invalid")
  expect(flatten("true").error).toBe("root")
  expect(flatten("  ")).toEqual({})
})
test("rejects mixed, sparse, malformed or conflicting paths", () => {
  for (const source of [
    "[1]",
    '{"x":[1]}',
    '{"x.y":2,"x":3}',
    '{"x":1,"x.y":2}',
    '{"x[0]":1,"x.y":2}',
    '{"[1000000000]":0}',
    '{"x[01]":1}',
    '{"x..y":1}',
    '{"":1}',
    '{"[0]x":1}',
    '{".a":1}',
    JSON.stringify({ a: 1, '["a"]': 2 }),
    JSON.stringify({ '["\\z"]': 0 }),
  ])
    expect(restore(source).error).toBe("path")
})
test("limits input bytes, depth, expanded paths and output", () => {
  for (const source of [
    "x".repeat(limit + 1),
    "é".repeat(limit / 2 + 1),
    "[".repeat(65) + "0" + "]".repeat(65),
    JSON.stringify(Array(50000).fill(0)),
    JSON.stringify({ ["a".repeat(5000)]: Array(300).fill(1) }),
    JSON.stringify({ x: "a".repeat(limit - 8) }),
    JSON.stringify({ ["é".repeat(500)]: Array(1300).fill(1) }),
  ])
    expect(flatten(source).error).toBe("large")
  expect(restore(JSON.stringify({ ["a.".repeat(64) + "a"]: 0 })).error).toBe(
    "large"
  )
  expect(
    restore(
      JSON.stringify(
        Object.fromEntries(
          Array.from({ length: 25000 }, (_, i) => [i + ".a", 0])
        )
      )
    ).error
  ).toBe("large")
})
const click = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }))
test("reverses the result and exports in either direction", () => {
  render(<Tool messages={m} />)
  click(m.example)
  click(m.download)
  expect(downloadBlob).toHaveBeenCalledWith(expect.any(Blob), "flat.json")
  click(m.reverse)
  expect(document.activeElement).toBe(screen.getByLabelText(m.flat))
  click(m.download)
  expect(downloadBlob).toHaveBeenCalledWith(expect.any(Blob), "nested.json")
  click(m.clear)
  click(m.example)
  click(m.flatten)
  fireEvent.change(screen.getByLabelText(m.nested), { target: { value: "{" } })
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
  open(new File(["[]"], "c.json"))
  fireEvent.change(screen.getByLabelText(m.nested), {
    target: { value: '{"a":2}' },
  })
  await screen.findByDisplayValue('{"a":2}')
})

test("counts empty containers as a level in both directions", () => {
  for (const depth of [63, 64]) {
    const key = Array(depth).fill("x").join(".")
    for (const leaf of [[], {}, 0]) {
      const flat = JSON.stringify({ [key]: leaf })
      const restored = restore(flat)
      if (depth === 64 && leaf !== 0) expect(restored.error).toBe("large")
      else
        expect(JSON.parse(flatten(restored.text!).text!)).toEqual(
          JSON.parse(flat)
        )
    }
  }
})
