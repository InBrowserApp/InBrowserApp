// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, it, vi } from "vitest"
import XPathTester from "./client"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  Reflect.deleteProperty(navigator, "clipboard")
})

function setup() {
  const { container } = render(<XPathTester lang="en" messages={m} />)
  const input = (name: string) =>
    screen.getByRole<HTMLTextAreaElement>("textbox", { name })
  const button = (name: string) =>
    screen.getByRole<HTMLButtonElement>("button", { name })
  const enter = (name: string, value: string) =>
    fireEvent.change(input(name), { target: { value } })
  const run = () => fireEvent.click(button(m.evaluate))
  const open = (file?: File) =>
    fireEvent.change(container.querySelector('input[type="file"]')!, {
      target: { files: file ? [file] : [] },
    })
  return { input, button, enter, run, open }
}

it("loads and clears the paired example and allows edits without stale results", () => {
  const { input, button, enter, run } = setup()
  expect(button(m.evaluate).disabled).toBe(true)
  fireEvent.click(button(m.example))
  expect(input(m.xml).value).toContain("The Greenhouse")
  expect(input(m.expression).value).toContain("//ns:book")
  enter(m.expression, "count(//book)")
  run()
  expect(screen.getByRole("status").textContent).toBe(m.number)
  expect(input(m.results).value).toBe("3")
  expect(
    screen.getByText(m.defaultPrefix.replace("{prefix}", "ns"))
  ).toBeTruthy()

  enter(m.expression, "//missing")
  expect(screen.getByRole("status").textContent).toBe(m.empty)
  run()
  expect(screen.getByRole("status").textContent).toBe(m.noMatches)
  fireEvent.click(button(m.clear))
  expect(input(m.xml).value).toBe("")
  expect(input(m.expression).value).toBe("")
})

it("provides recovery for invalid XML, XPath and namespace bindings", () => {
  const { input, enter, run } = setup()
  enter(m.xml, "<catalog>")
  enter(m.expression, "//book")
  run()
  expect(screen.getByRole("alert").textContent).toBe(m.invalidXml)
  expect(input(m.xml).value).toBe("<catalog>")
  enter(m.xml, "<catalog />")
  enter(m.expression, "//*[")
  run()
  expect(screen.getByRole("alert").textContent).toBe(m.invalidXPath)
  enter(m.expression, "string(//missing)")
  screen.getByText(m.namespaces).parentElement!.setAttribute("open", "")
  enter(m.namespaceHelp, "missing=\n")
  run()
  expect(screen.getByRole("alert").textContent).toBe(
    m.invalidNamespaces.replace("{line}", "1")
  )
  enter(m.namespaceHelp, "n=urn:books")
  run()
  expect(screen.getByRole("status").textContent).toBe(m.string)
  expect(screen.getByText(m.emptyValue)).toBeTruthy()
})

it("opens XML files locally and retains the full clipboard result when the preview is shortened", async () => {
  const { input, button, open, enter, run } = setup()
  const writeText = vi.fn().mockResolvedValue(undefined)
  Object.defineProperty(navigator, "clipboard", {
    value: { writeText },
    configurable: true,
  })
  const value = "z".repeat(36_000)
  fireEvent.click(button(m.open))
  open()
  open(new File(["<root>" + value + "</root>"], "catalog.xml"))
  await screen.findByText("catalog.xml")
  enter(m.expression, "string(/root)")
  run()
  expect(input(m.results).value).toHaveLength(32_000)
  expect(screen.getByText(m.preview)).toBeTruthy()
  fireEvent.click(button(m.copy))
  await screen.findByRole("button", { name: m.copied })
  expect(writeText).toHaveBeenCalledWith(value)

  open(new File([new Uint8Array([0xff])], "bad.xml"))
  expect((await screen.findByRole("alert")).textContent).toBe(m.readError)
  expect(input(m.xml).value).toContain(value)
})

it("reports an empty attribute as a match with an empty value", () => {
  const { enter, run } = setup()
  enter(m.xml, '<entry title="" />')
  enter(m.expression, "//entry/@title")
  run()
  expect(screen.getByRole("status").textContent).toBe(
    m.nodes.replace("{count}", "1")
  )
  expect(screen.getByText(m.emptyValue)).toBeTruthy()
})
