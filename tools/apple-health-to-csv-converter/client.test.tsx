import { render, screen, fireEvent, cleanup } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { csv, type Result } from "./core/csv"
import { convert } from "./core/health"
import Client from "./client"
import m from "./messages/en.json"
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const file = (s: string) => new File([s], "export.xml")
const record =
  '<Record type="HKQuantityTypeIdentifierStepCount" value="240" unit="count" startDate="2025-02-01 08:03:34 +0800" endDate="2025-02-01 08:06:30 +0800" sourceName="A &amp; B"/>'
const wrap = (s: string) => "<HealthData>" + s + "</HealthData>"
test("keeps dates and numeric values but protects formulas and skips nested records", async () => {
  const r = await convert(
    file(
      "<!DOCTYPE HealthData [<!ELEMENT HealthData ANY>]>" +
        wrap(
          record +
            "<Correlation>" +
            record +
            "</Correlation>" +
            record.replace("240", "-0.5").replace("A &amp; B", "=1+2;@a")
        )
    )
  )
  if ("error" in r) throw Error(r.error)
  expect(r.groups[0]!.total).toBe(2)
  const text = await csv(r.groups).text()
  expect(text).toContain(
    "240,count,2025-02-01 08:03:34 +0800,2025-02-01 08:06:30 +0800,,A & B,"
  )
  expect(text).toContain(",-0.5,")
  expect(text).toContain("'=1+2;'@a")
})
test("rejects unrelated, damaged, malicious and excessive inputs", async () => {
  for (const bad of [
    "<doc/>",
    "<HealthData>" + record,
    wrap("<Record/>"),
    wrap('<Record type="x"/>'),
    wrap('<Record type="x" startDate="d"/>'),
    "<!DOCTYPE HealthData SYSTEM 'url'>" + wrap(record),
    "<!DOCTYPE HealthData [<!ENTITY x 'y'>]>" + wrap(record),
    wrap("<x>".repeat(65)),
    wrap("a".repeat(4400000)),
  ]) {
    expect(await convert(file(bad))).toEqual({ error: "invalid" })
  }
  expect(await convert(file(wrap("<Workout/>")))).toEqual({ error: "empty" })
  expect(await convert(new File([], "Archive.ZIP"))).toEqual({ error: "zip" })
  expect(await convert({ name: "file.xml", size: 3e9 } as File)).toEqual({
    error: "large",
  })
  expect(
    await convert(
      file(
        wrap(
          Array.from({ length: 1001 }, (_, i) =>
            record.replace("StepCount", "x" + i)
          ).join("")
        )
      )
    )
  ).toEqual({ error: "large" })
})
test("retains the first and last rows across batches and UTF-8 chunk boundaries", async () => {
  const r = await convert(
    file(
      wrap(
        '<Record type="ZZZ" startDate="a" endDate="b"/>' +
          record.replace("A &amp; B", "🙂".repeat(80000)) +
          record.repeat(2047)
      )
    )
  )
  if ("error" in r) throw Error(r.error)
  expect((await csv(r.groups).text()).trim().split("\r\n")).toHaveLength(2050)
  expect(r.groups[0]!.preview).toHaveLength(10)
  expect(r.groups[0]!.preview[0]![3]).toBe("🙂".repeat(99) + "…")
})
test("exports all rows and removes stale results when replaced", async () => {
  vi.stubGlobal(
    "Worker",
    class {
      onmessage!: (e: MessageEvent<Result>) => void
      async postMessage(f: File) {
        this.onmessage(new MessageEvent("message", { data: await convert(f) }))
      }
      terminate() {}
    }
  )
  const { container } = render(<Client lang="en" messages={m} />)
  fireEvent.click(screen.getByText(m.example))
  await screen.findByText("82 count/min")
  fireEvent.click(screen.getByText(m.download))
  expect(vi.mocked(downloadBlob).mock.calls[0]![1]).toBe("apple-health.csv")
  const viewport = () => screen.getByRole("table").parentElement!
  viewport().scrollTop = 200
  fireEvent.change(screen.getByRole("combobox"), {
    target: { value: "HKQuantityTypeIdentifierStepCount" },
  })
  expect(viewport().scrollTop).toBe(0)
  expect(container.querySelectorAll("tbody tr")).toHaveLength(2)
  fireEvent.click(screen.getByText(m.download))
  const [blob, name] = vi.mocked(downloadBlob).mock.calls[1]!
  expect(name).toBe("apple-health-StepCount.csv")
  expect(await blob.text()).not.toContain("HeartRate")
  const load = (s: string) =>
    fireEvent.change(container.querySelector("input")!, {
      target: { files: [file(s)] },
    })
  load(
    wrap(
      '<Record type="HKCategoryTypeIdentifierSleepAnalysis" startDate="date" endDate="date"/>'.repeat(
        12
      )
    )
  )
  await screen.findByText("12")
  expect(screen.getAllByText("—")).toHaveLength(20)
  expect(container.querySelectorAll("tbody tr")).toHaveLength(10)
  load("<calls/>")
  expect(screen.queryByText(m.download)).toBeNull()
  await screen.findByText(m.invalid)
  fireEvent.click(screen.getByText(m.clear))
  expect(screen.getByText(m.chooseFile)).toBeTruthy()
})
test("reports an unavailable worker", () => {
  vi.stubGlobal("Worker", undefined)
  render(<Client lang="en" messages={m} />)
  fireEvent.click(screen.getByText(m.example))
  expect(screen.getByText(m.error)).toBeTruthy()
})
