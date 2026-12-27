import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { marked } from "marked"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { markdown } from "./core/markdown"
import { parseRecords, limit } from "./core/convert"
import Tool from "./client"
import m from "./messages/en.json"
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(cleanup)
test("aligns sparse fields and preserves JSON tokens, null and large numbers", () => {
  const source =
    '[{"id":90071992547409931234,"a.b":0,"a":{"b":2.40},"x":null},{"x":false,"__proto__":["y"]}]'
  const result = parseRecords(source, true)!
  expect(result.header).toEqual(["id", "a\\.b", "a.b", "x", "__proto__"])
  expect(result.rows).toEqual([
    ["90071992547409931234", "0", "2.40", "null", ""],
    ["", "", "", "false", '["y"]'],
  ])
  expect(parseRecords(source, false)?.rows?.[0]?.[2]).toBe('{"b":2.40}')
})
test("renders literal punctuation and line breaks without injecting HTML", () => {
  const text = '<img src="x"> **strong** &lt; [label](url) `code` A|B \\|'
  const data = parseRecords(
    JSON.stringify([{ "a|b": text, c: "first\r\nsecond" }]),
    true
  )!
  const md = markdown(data.header!, data.rows!)
  const page = new DOMParser().parseFromString(
    marked.parse(md, { async: false }),
    "text/html"
  )
  expect(page.querySelectorAll("th")).toHaveLength(2)
  expect(page.querySelector("th")?.textContent).toBe("a|b")
  expect(page.querySelector("td")?.textContent).toBe(text)
  expect(page.querySelectorAll("td br")).toHaveLength(1)
  expect(page.querySelector("img,strong,a,code")).toBeNull()
})
test("bounds input bytes, columns and the expanded grid", () => {
  for (const input of ["[]", "[1]", "{}", "[{},null]"])
    expect(parseRecords(input, true)?.error).toBe("invalidRecords")
  expect(parseRecords("[{}]", true)?.error).toBe("noColumns")
  expect(parseRecords("é".repeat(limit / 2 + 1), true)?.error).toBe("large")
  const many = Array.from({ length: 51 }, (_, i) => ({ [i]: 1 }))
  expect(
    parseRecords(JSON.stringify([Object.assign({}, ...many)]), true)?.error
  ).toBe("large")
  expect(parseRecords(JSON.stringify(many.slice(0, 45)), true)?.error).toBe(
    "large"
  )
})
const click = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }))
test("switches between preview and Markdown, downloads, clears and validates", () => {
  render(<Tool messages={m} lang="en" />)
  click(m.example)
  expect(screen.getByText("contact.city")).toBeTruthy()
  fireEvent.click(screen.getByRole("checkbox"))
  click(m.code)
  expect(
    (
      screen.getByLabelText(m.code, {
        selector: "textarea",
      }) as HTMLTextAreaElement
    ).value
  ).toContain('{"city":"Oslo"}')
  click(m.download)
  expect(downloadBlob).toHaveBeenCalledWith(expect.any(Blob), "table.md")
  click(m.clear)
  fireEvent.change(screen.getByRole("textbox"), { target: { value: "[" } })
  expect(screen.getByRole("alert").textContent).toBe(m.invalidJson)
})
test("does not leave stale exports on file errors or replace pasted data with a pending file", async () => {
  const view = render(<Tool messages={m} lang="en" />)
  const open = (file: File) =>
    fireEvent.change(view.container.querySelector("input[type=file]")!, {
      target: { files: [file] },
    })
  open(new File(['[{"item":"Tea"}]'], "items.json"))
  await screen.findByText("Tea")
  open(new File(["a".repeat(limit + 1)], "large.json"))
  expect(screen.queryByRole("table")).toBeNull()
  expect(screen.getByText(m.large)).toBeTruthy()
  open(new File([new Uint8Array([255])], "bad.json"))
  await screen.findByText(m.fileError)
  open(new File(["[]"], "slow.json"))
  fireEvent.change(screen.getByRole("textbox"), {
    target: { value: '[{"item":"Coffee"}]' },
  })
  await screen.findByText("Coffee")
})
test("renders URLs literally even inside compact JSON", () => {
  const url = "https://www.example.org/a_b?a=1&b=2"
  const nested = { site: "www.example.org/a_b?a=1&b=2" }
  const data = parseRecords(JSON.stringify([{ url, nested }]), false)!
  const md = markdown(data.header!, data.rows!)
  const page = new DOMParser().parseFromString(
    marked.parse(md, { async: false }),
    "text/html"
  )
  expect(
    Array.from(page.querySelectorAll("td"), (cell) => cell.textContent)
  ).toEqual([url, JSON.stringify(nested)])
})
test("keeps boundary spaces in cell text", () => {
  const data = parseRecords('[{"key":"  A  "}]', true)!
  const md = markdown(data.header!, data.rows!)
  const page = new DOMParser().parseFromString(
    marked.parse(md, { async: false }),
    "text/html"
  )
  expect(page.querySelector("td")?.textContent).toBe("  A  ")
})
