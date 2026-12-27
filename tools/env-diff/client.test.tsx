import { cleanup, render, screen, fireEvent } from "@testing-library/react"
import { afterEach, test, expect } from "vitest"
import { compare, parse, readFile } from "./core/diff"
import Client from "./client"
import m from "./messages/en.json"

afterEach(cleanup)

test("compares parsed values by exact key including empty, multiline and inherited names", () => {
  const a = parse(
    'export MULTI="a\\nb"\nEMPTY=\nPORT=1\n__proto__=x\nCase=one\nconstructor=y'
  )
  const b = parse('PORT=001\nMULTI="a\nb" # same\ncase=one\n__proto__=x')
  expect(compare(a.values!, b.values!)).toEqual({
    onlyA: ["Case", "EMPTY", "constructor"],
    onlyB: ["case"],
    changed: ["PORT"],
    same: 2,
  })
})
test("retains only safe diagnostics and treats duplicates as last assignment wins", () => {
  expect(parse("PORT=1\nPORT=2")).toEqual({
    values: { PORT: "2" },
    issue: "duplicate",
    line: 2,
  })
  expect(parse("A=“x”")).toMatchObject({ issue: "smartQuote", line: 1 })
  expect(parse("K=a\nprivate fragment=not-public")).toEqual({
    issue: "invalid",
    line: 2,
  })
  expect(parse("K=a\nK=b\nBAD")).toEqual({ issue: "invalid", line: 3 })
  expect(parse("K=\0")).toEqual({ issue: "unreadable" })
  expect(parse("a".repeat(262145))).toEqual({ issue: "tooLarge" })
  expect(parse("é".repeat(131073))).toEqual({ issue: "tooLarge" })
})
test("rejects oversized and non UTF-8 files", async () => {
  expect(await readFile(new File(["x".repeat(262145)], ".env"))).toEqual({
    issue: "tooLarge",
  })
  expect(await readFile(new File([new Uint8Array([255])], ".env"))).toEqual({
    issue: "unreadable",
  })
  expect(await readFile(new File(["KEY=value"], ".env"))).toEqual({
    values: { KEY: "value" },
  })
})
test("keeps pasted data out of the DOM and drops stale reports on failure", () => {
  const { container } = render(<Client lang="en" messages={m} />)
  const [a, b] = screen.getAllByRole("textbox")
  const paste = (target: HTMLElement, data: string) =>
    fireEvent.paste(target, { clipboardData: { getData: () => data } })
  paste(a!, "K=private1\nX=1")
  paste(b!, "K=private2")
  screen.getByText("K")
  screen.getByText("X")
  expect(container.innerHTML).not.toContain("private")
  expect(a).toHaveProperty("value", "")
  fireEvent.click(screen.getByText(m.swap))
  screen.getByRole("heading", { name: "Only in B · 1" })
  paste(a!, "private fragment=foo")
  expect(screen.queryByText(m.copy)).toBeNull()
  expect(container.innerHTML).not.toContain("private")
  fireEvent.click(screen.getByText(m.clear))
  fireEvent.click(screen.getByText(m.sample))
  screen.getByText("PORT")
})
