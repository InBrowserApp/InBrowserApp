// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Client from "./client"
import { svgDataUrl } from "./core/encode"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const ns = "http://www.w3.org/2000/svg"
function decode(value: string) {
  expect(value).toMatch(/^data:image\/svg\+xml,/)
  return decodeURIComponent(value.slice(value.indexOf(",") + 1))
}
test("encodes CSS delimiters, percent signs, Unicode and local references", () => {
  const url = svgDataUrl(`<svg viewBox="0 0 10 10">
 <path id="line" stroke="#2563eb"/>
 <use href="#line"/><text>50% ' " ✓ 你好</text></svg>`)
  expect(url).not.toMatch(/[#"'<>\s]/)
  expect(url).toContain("%232563eb")
  const doc = new DOMParser().parseFromString(decode(url), "image/svg+xml")
  expect(doc.documentElement.namespaceURI).toBe(ns)
  expect(doc.querySelector("use")?.getAttribute("href")).toBe("#line")
  expect(doc.querySelector("text")?.textContent).toBe(`50% ' " ✓ 你好`)
  expect(doc.documentElement.textContent).toContain("\n")
})
test("keeps existing namespaces and emits the root without encoding declarations", () => {
  expect(
    decode(
      svgDataUrl(
        `\n  <?xml version="1.0" encoding="utf-8"?><s:svg xmlns:s="${ns}"/>`
      )
    )
  ).toBe(`<s:svg xmlns:s="${ns}"/>`)
  expect(decode(svgDataUrl(`<!-- <svg> --><svg/>`))).toBe(
    `<svg xmlns="${ns}"/>`
  )
})
test("distinguishes literal DOCTYPE text from an XML declaration", () => {
  const source =
    "<!-- <!DOCTYPE svg> --><svg><text><![CDATA[<!DOCTYPE svg>]]></text></svg>"
  expect(decode(svgDataUrl(source))).toContain("<![CDATA[<!DOCTYPE svg>]]>")
})
test.each([
  " ",
  "<svg>",
  "<svg>\ud800a</svg>",
  "<path/>",
  "<svg/><svg/>",
  '<svg xmlns="urn:other"/>',
  '<svg xmlns=""/>',
  "<!DOCTYPE svg><svg/>",
  '<?xml version="1.0"?><!-- comment --><!DOCTYPE svg><svg/>',
])("rejects %s", (source) => expect(svgDataUrl(source)).toBe(""))
test("copies declarations, isolates preview markup, clears stale output and restores the example", () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client messages={m} />)
  const input = screen.getByLabelText(m.input)
  const select = screen.getByLabelText(m.format)
  const set = (value: string) => fireEvent.change(input, { target: { value } })
  set('<svg><script id="unsafe">alert(1)</script></svg>')
  expect(document.getElementById("unsafe")).toBeNull()
  const url = screen.getByRole("img").getAttribute("src")!
  expect(decode(url)).toContain("script")
  for (const format of ["background-image", "mask-image", "data"]) {
    fireEvent.change(select, { target: { value: format } })
    fireEvent.click(screen.getByText(m.copy))
    expect(writeText).toHaveBeenLastCalledWith(
      format === "data" ? url : `${format}: url("${url}");`
    )
  }
  fireEvent.error(screen.getByRole("img"))
  expect(screen.getByRole("alert").textContent).toBe(m.previewError)
  set("<svg>")
  expect(screen.getByRole("alert").textContent).toBe(m.invalid)
  expect(screen.getByText(m.copy).closest("button")).toHaveProperty(
    "disabled",
    true
  )
  expect(screen.getByLabelText(m.data)).toHaveProperty("value", "")
  fireEvent.click(screen.getByText(m.clear))
  expect(screen.queryByRole("alert")).toBeNull()
  fireEvent.click(screen.getByText(m.example))
  expect(screen.getByRole("img").getAttribute("src")).toContain("%232563eb")
})
test("preserves the root markup after non-ASCII comments and strips trailing processing instructions", () => {
  const source = `<svg xmlns="${ns}" data-text='&lt;🙂&gt;'><text>é</text></svg>`
  expect(decode(svgDataUrl(`<!-- 🙂 -->\r\n${source}<?after ignored?>`))).toBe(
    source
  )
})
