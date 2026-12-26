import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import DomainExtractor from "./client"
import { extractDomains } from "./extract"
import m from "./messages/en.json"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.clearAllMocks()
})

test("strips URL details and respects ICANN exceptions and private suffixes", () => {
  const input = [
    " HTTPS://user:secret@Shop.Example.CO.UK.:443/cart?url=not.example.org#foo ",
    "//a.city.kawasaki.jp/path",
    "blog.alice.github.io",
    "bob.github.io:8000/@alice",
    "www.bücher.de",
    "食狮.公司.cn",
  ].join("\r\n")
  expect(extractDomains(input, false)).toEqual([
    "example.co.uk",
    "city.kawasaki.jp",
    "alice.github.io",
    "bob.github.io",
    "xn--bcher-kva.de",
    "xn--85x722f.xn--55qx5d.cn",
  ])
  expect(extractDomains(input, true)[0]).toBe("shop.example.co.uk")
})

test("skips non-sites and malformed rows in either mode", () => {
  const rows = [
    "",
    "a@example.com",
    "mailto:person@example.org",
    "ftp://example.org",
    "//",
    "/relative.example.com",
    "abc..com",
    "*.co.uk",
    "_x.example.com",
    "-x.com",
    "x-.com",
    ".example.com",
    "example.com..",
    "127.0.0.1",
    "http://[::1]",
    "localhost",
    "abc.unknown-suffix",
    "co.uk",
    "github.io",
    "two.com one.net",
    "example.com:99999",
    "\\example.com",
    "a".repeat(254) + ".com",
  ]
  for (const keep of [true, false])
    expect(extractDomains(rows.join("\n"), keep)).toEqual([])
})

test("preserves source and order when changing mode, copying and downloading", async () => {
  const write = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue()
  render(<DomainExtractor lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const toggle = (name: string) =>
    fireEvent.click(screen.getByRole("checkbox", { name }))
  click(m.example)
  const output = screen.getByLabelText<HTMLTextAreaElement>(m.output)
  expect(output.value).toBe("example.co.uk\nexample.org")
  screen.getByText("Found 4 · Listed 2")
  toggle(m.unique)
  expect(output.value).toBe(
    "example.co.uk\nexample.co.uk\nexample.org\nexample.org"
  )
  toggle(m.keep)
  const list =
    "shop.example.co.uk\nwww.example.co.uk\ndocs.example.org\nexample.org"
  expect(screen.getByLabelText<HTMLTextAreaElement>(m.hosts).value).toBe(list)
  expect(screen.getByLabelText<HTMLTextAreaElement>(m.input).value).toBe(
    m.sample
  )
  click(m.copy)
  await screen.findByText(m.copied)
  expect(write).toHaveBeenCalledWith(list)
  click(m.download)
  const [file, name] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(name).toBe("hostnames.txt")
  expect(await file.text()).toBe(list)
  click(m.clear)
  expect(output.value).toBe("")
})

test("rejects oversized pastes before insertion while allowing replacement", () => {
  render(<DomainExtractor lang="en" messages={m} />)
  const input = screen.getByLabelText<HTMLTextAreaElement>(m.input)
  const paste = (node: HTMLElement, length: number) =>
    fireEvent.paste(node, {
      clipboardData: { getData: () => "a".repeat(length) },
    })
  fireEvent.change(input, { target: { value: "example.org" } })
  const output = screen.getByLabelText<HTMLTextAreaElement>(m.output)
  output.scrollTop = 80
  input.setSelectionRange(0, 0)
  expect(paste(input, 1_000_000)).toBe(false)
  screen.getByRole("alert")
  expect(input.value).toBe("example.org")
  expect(output.value).toBe("example.org")
  expect(output.scrollTop).toBe(80)
  fireEvent.blur(input)
  expect(screen.queryByRole("alert")).toBeNull()
  input.select()
  expect(paste(input, 1_000_000)).toBe(true)
  expect(screen.queryByRole("alert")).toBeNull()
  expect(paste(screen.getByLabelText(m.output), 1_000_001)).toBe(true)
  expect(paste(input, 1_000_001)).toBe(false)
  fireEvent.input(input, { target: { value: "example.net" } })
  expect(screen.queryByRole("alert")).toBeNull()
})

test("replaces a large selection without dropping surrounding rows", () => {
  render(<DomainExtractor lang="en" messages={m} />)
  const input = screen.getByLabelText<HTMLTextAreaElement>(m.input)
  const rows = "example.org\n".repeat(10000)
  fireEvent.change(input, { target: { value: "a.org\n" + rows + "b.org" } })
  input.setSelectionRange(6, 6 + rows.length)
  expect(
    fireEvent.paste(input, { clipboardData: { getData: () => "c.org\n" } })
  ).toBe(false)
  expect(input.value).toBe("a.org\nc.org\nb.org")
  expect(screen.getByLabelText<HTMLTextAreaElement>(m.output).value).toBe(
    input.value
  )
})
