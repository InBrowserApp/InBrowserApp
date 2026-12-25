import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import TextLineFilter from "./client"
import { filterLines } from "./core/filter"
import m from "./messages/en.json"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(cleanup)

const options = {
  lang: "en",
  position: "contains",
  remove: false,
  caseSensitive: false,
} as const

test("preserves whitespace, punctuation and duplicates across mixed line endings", () => {
  const input = "ß.txt\rRésumé.PDF\r\nRésumé.PDF\notherXpdf\nfile.pdf \n"
  expect(filterLines(input, ".pdf", { ...options, position: "ends" })).toEqual({
    kept: 2,
    total: 5,
    text: "Résumé.PDF\nRésumé.PDF",
  })
  expect(
    filterLines(input, "Résumé", {
      ...options,
      position: "starts",
      remove: true,
    })
  ).toEqual({ kept: 3, total: 5, text: "ß.txt\notherXpdf\nfile.pdf " })
})

test("distinguishes no result from retained blank lines and missing input", () => {
  expect(filterLines("\n", "x", options)).toEqual({
    kept: 0,
    total: 1,
    text: "",
  })
  expect(filterLines("a\n\n#end\n", "#", { ...options, remove: true })).toEqual(
    { kept: 2, total: 3, text: "a\n\n" }
  )
  expect(filterLines("a\nb", "", options)).toBeNull()
  expect(filterLines("", "x", options)).toBeNull()
})

test("keeps the source intact when changing the filter or saving a subset", async () => {
  render(<TextLineFilter lang="en" messages={m} />)
  const input = screen.getByLabelText(m.source) as HTMLTextAreaElement
  const output = screen.getByLabelText(m.output) as HTMLTextAreaElement
  const query = screen.getByLabelText(m.query)
  const save = screen.getByRole("button", {
    name: m.download,
  }) as HTMLButtonElement
  expect(save.disabled).toBe(true)
  fireEvent.click(screen.getByText(m.example))
  expect(output.value).toBe("09:01 ERROR timeout\n09:02 INFO  no errors")
  fireEvent.click(screen.getByRole("checkbox"))
  expect(output.value).toBe("09:02 INFO  no errors")
  fireEvent.change(input, { target: { value: " # data\n# remove\n#again" } })
  fireEvent.change(query, { target: { value: "#" } })
  fireEvent.click(screen.getByText(m.remove))
  expect(save.disabled).toBe(true)
  expect(output.placeholder).toBe(m.none)
  fireEvent.change(screen.getByRole("combobox"), {
    target: { value: "starts" },
  })
  expect(output.value).toBe(" # data")
  expect(input.value).toBe(" # data\n# remove\n#again")
  fireEvent.click(save)
  expect(await vi.mocked(downloadBlob).mock.calls[0]![0].text()).toBe(
    output.value
  )
  fireEvent.click(screen.getByText(m.clear))
  expect(input.value).toBe("")
  expect(output.value).toBe("")
  expect(document.activeElement).toBe(input)
  fireEvent.change(query, { target: { value: ".pdf" } })
  fireEvent.click(screen.getByText(m.clear))
  expect(screen.getByText(m.example)).toBeTruthy()
})

test("matches dotted and dotless I separately in Turkish", () => {
  const tr = { ...options, lang: "tr" }
  expect(filterLines("İstanbul\nISTANBUL", "istanbul", tr)?.text).toBe(
    "İstanbul"
  )
  expect(filterLines("IĞDIR\nİzmir", "ığdır", tr)?.text).toBe("IĞDIR")
})
