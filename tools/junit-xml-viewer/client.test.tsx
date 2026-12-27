import { render, screen, fireEvent, cleanup } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { readReport, type Result } from "./core/report"
import Client from "./client"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const file = (xml: string) => new File([xml], "test.xml")
const parse = (xml: string) => readReport(file(xml))
const cases = (n: number) =>
  "<testsuite>" +
  Array.from({ length: n }, (_, i) => '<testcase name="case' + i + '"/>').join(
    ""
  ) +
  "</testsuite>"
test("counts cases, keeps duplicate names and orders outcomes by precedence", async () => {
  const r =
    await parse(`<testsuite tests="100" name="outer"><testsuite name="inner">
 <testcase name="same" time="bad"><properties/><system-out>hello</system-out></testcase>
 <testcase name="same"><skipped/><error type="A" message="B"><![CDATA[<test>]]></error><failure/><system-err>warning</system-err></testcase>
 </testsuite><testcase name="other" time="0.0"><failure>line &amp; line</failure></testcase></testsuite>`)
  if ("error" in r) throw Error(r.error)
  expect(
    r.cases.map((c) => [c.name, c.status, c.suite.name, c.seconds])
  ).toEqual([
    ["same", "errorStatus", "outer / inner", ""],
    ["other", "failed", "outer", "0.0"],
    ["same", "passed", "outer / inner", ""],
  ])
  expect(r.cases[0]!.details).toContain("error · A · B\n<test>")
  expect(r.cases[0]!.details).toContain("system-err\nwarning")
  expect(r.cases[1]!.details).toContain("line & line")
})
test("does not trust broken XML, missing names, DTDs or totals alone", async () => {
  for (const s of [
    "<report/>",
    "<testsuite><testcase/></testsuite>",
    "<testsuite><x><testsuite/></x></testsuite>",
    '<testsuites><testcase name="a"/></testsuites>',
    "<!DOCTYPE testsuite><testsuite/>",
    "<testsuite>".repeat(130),
    "<testsuite>",
  ])
    expect(await parse(s)).toEqual({ error: "invalid" })
  expect(await parse('<testsuite tests="4"/>')).toEqual({ error: "empty" })
  expect(await readReport({ size: 21e6 } as File)).toEqual({ error: "large" })
  expect(
    await parse(
      '<testsuite name="' +
        "a".repeat(30000) +
        '">' +
        "<testsuite/>".repeat(700) +
        "</testsuite>"
    )
  ).toEqual({ error: "large" })
  expect(await parse(cases(50001))).toEqual({ error: "large" })
})
test("filters, copies, pages, replaces and clears reports", async () => {
  vi.stubGlobal(
    "Worker",
    class {
      onmessage!: (e: MessageEvent<Result>) => void
      async postMessage(f: File) {
        this.onmessage(
          new MessageEvent("message", { data: await readReport(f) })
        )
      }
      terminate() {}
    }
  )
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  const { container } = render(<Client lang="en" messages={m} />)
  fireEvent.click(screen.getByText(m.example))
  await screen.findByText("test_total")
  fireEvent.click(screen.getByRole("button", { name: /Failed/ }))
  expect(screen.queryByText("test_coupon")).toBeNull()
  fireEvent.click(screen.getByText(m.details))
  fireEvent.click(screen.getByText(m.copy))
  await screen.findByText(m.copied)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("Received: 40")
  )
  const search = (value: string) =>
    fireEvent.change(screen.getByRole("searchbox"), { target: { value } })
  search("zzz")
  expect(screen.getByText(m.none)).toBeTruthy()
  search("CART")
  expect(screen.getByText("test_total")).toBeTruthy()
  const load = (xml: string) =>
    fireEvent.change(container.querySelector('input[type="file"]')!, {
      target: { files: [file(xml)] },
    })
  load(
    "<testsuites>" +
      ["payments", "orders"]
        .map(
          (name) =>
            '<testsuite name="' +
            name +
            '"><testsuite name="unit"><testcase name="total"/><testcase name="price"/></testsuite></testsuite>'
        )
        .join("") +
      "</testsuites>"
  )
  await screen.findAllByText("payments / unit")
  search("PAYMENTS")
  expect(screen.getAllByText("total")).toHaveLength(1)
  expect(screen.queryByText("orders / unit")).toBeNull()
  load(cases(51))
  await screen.findByText("case0")
  const list = screen.getByRole("list")
  list.scrollIntoView = vi.fn()
  fireEvent.click(screen.getByText(m.next))
  expect(document.activeElement).toBe(list)
  expect(list.scrollIntoView).toHaveBeenCalled()
  expect(screen.getByText("case25")).toBeTruthy()
  fireEvent.click(screen.getByText(m.previous))
  expect(screen.getByText("case0")).toBeTruthy()
  load("<bad/>")
  await screen.findByText(m.invalid)
  fireEvent.click(screen.getByText(m.clear))
  expect(screen.getByText(m.chooseFile)).toBeTruthy()
})
test("handles worker startup errors", () => {
  vi.stubGlobal("Worker", undefined)
  render(<Client lang="en" messages={m} />)
  fireEvent.click(screen.getByText(m.example))
  expect(screen.getByText(m.error)).toBeTruthy()
})
