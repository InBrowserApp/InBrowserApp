import { renderToString } from "react-dom/server"
import { act, cleanup, render, screen, fireEvent } from "@testing-library/react"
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
    warnings: { duplicate: [2], smartQuote: [] },
  })
  expect(parse("A=“x”\nA=“y”\nB=1\nB=2").warnings).toEqual({
    duplicate: [2, 4],
    smartQuote: [1, 2],
  })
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
    fireEvent.paste(target, {
      clipboardData: { files: [], types: ["text/plain"], getData: () => data },
    })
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

test("blocks native input before hydration", () => {
  const host = document.createElement("div")
  host.innerHTML = renderToString(<Client lang="en" messages={m} />)
  expect(
    host.querySelectorAll("textarea:disabled,input[type=file]:disabled")
  ).toHaveLength(4)
})

test("handles file-only paste and ignores unrelated clipboard items and stale file reads", async () => {
  render(<Client lang="en" messages={m} />)
  fireEvent.click(screen.getByText(m.sample))
  const [a] = screen.getAllByRole("textbox")
  fireEvent.paste(a!, { clipboardData: { files: [], types: ["text/html"] } })
  screen.getByText("LOG_LEVEL")
  const file = new File(["NEW=secret"], ".env")
  fireEvent.paste(a!, { clipboardData: { files: [file], types: ["Files"] } })
  await screen.findByText("NEW")
  let finish!: (buffer: ArrayBuffer) => void
  const delayed = {
    size: 12,
    arrayBuffer: () =>
      new Promise<ArrayBuffer>((resolve) => {
        finish = resolve
      }),
  }
  fireEvent.paste(a!, { clipboardData: { files: [delayed], types: ["Files"] } })
  fireEvent.click(screen.getByText(m.clear))
  await act(async () => finish(new TextEncoder().encode("OLD=secret").buffer))
  expect(screen.queryByText("Variables · 1")).toBeNull()
  screen.getByText(m.sample)
})

test("shows both warning types with bounded output for repeated keys", () => {
  render(<Client lang="en" messages={m} />)
  fireEvent.paste(screen.getAllByRole("textbox")[0]!, {
    clipboardData: {
      files: [],
      types: ["text/plain"],
      getData: () => "A=“x”\n" + "A=private\n".repeat(8),
    },
  })
  screen.getByText(/Curly quotes on line 1/)
  screen.getByText(/Repeated key on line 2.*Repeated key on line 4/)
  screen.getByText("+5")
  expect(screen.queryByText(/Repeated key on line 5/)).toBeNull()
})
