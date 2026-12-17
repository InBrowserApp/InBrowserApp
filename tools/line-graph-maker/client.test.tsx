import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import Maker from "./client"
import m from "./messages/en.json"
import { analyze } from "./core/lines"
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.clearAllMocks()
  vi.unstubAllGlobals()
})
test("plots quoted labels, signed decimals, a zero baseline and close readings", () => {
  expect(analyze('Day;A\n"Tue, AM";-0,1\nWed;0,3', "de", false)).toMatchObject({
    kind: "valid",
    labels: ["Tue, AM", "Wed"],
    series: [
      {
        points: [
          { ratio: 1, text: "-0,1" },
          { ratio: 0, text: "0,3" },
        ],
      },
    ],
  })
  expect(analyze("Day\tA\nx\t2\ny\t4", "en", true)).toMatchObject({
    series: [{ points: [{ ratio: 0.5 }, { ratio: 0 }] }],
  })
  expect(
    analyze("x,y\na,999999999.9998\nb,999999999.9999", "en", false)
  ).toMatchObject({ series: [{ points: [{ ratio: 1 }, { ratio: 0 }] }] })
  expect(analyze("x,y\na,-0\nb,0", "en", false)).toMatchObject({
    series: [{ points: [{ text: "0", ratio: 0.5 }, { ratio: 0.5 }] }],
  })
})
test("distinguishes decimal commas from column separators", () => {
  for (const delimiter of [";", "\t"]) {
    const input = ["Datum;Preis, EUR", "Mo;1,50", "Di;2,50"]
      .join("\n")
      .replaceAll(";", delimiter)
    expect(analyze(input, "de", false)).toMatchObject({
      labels: ["Mo", "Di"],
      series: [
        { name: "Preis, EUR", points: [{ text: "1,5" }, { text: "2,5" }] },
      ],
    })
  }
  expect(
    analyze("sep=,\nDay;time,Price\nMo;1,50\nDi;2,50", "de", false)
  ).toMatchObject({ labels: ["Mo;1", "Di;2"] })
  expect(
    analyze('"Day;time",Price\n"Mo;1",50\n"Di;2",50', "de", false)
  ).toMatchObject({ labels: ["Mo;1", "Di;2"] })
})
test("rejects missing cells, ambiguous headings and malformed CSV", () => {
  for (const header of [
    "A",
    "a,,b",
    "a,b,b",
    "a,b,b\u2060",
    ",a",
    "a,b,c,d,e,f",
  ])
    expect(analyze(header + "\nx,0\ny,0", "en", false).kind).toBe("header")
  for (const row of [
    "z,",
    "z,1,2",
    ",1",
    "z,1e3",
    "z,1000000000",
    "z,0.00001",
    "z,text",
  ])
    expect(analyze("Day,A\nx,1\n" + row, "en", false)).toEqual({
      kind: "invalid",
      row: 3,
    })
  expect(analyze('Day,A\nx,1\ny,"2', "en", false).kind).toBe("format")
  for (const text of [
    "x".repeat(12001),
    "x,y\na,1",
    "x,y\n" + "b,1\n".repeat(61),
    "x,y\na,1\n" + "x".repeat(21) + ",1",
  ])
    expect(analyze(text, "en", false).kind).toBe("limit")
})
test("plots multiple series, escapes XML and recovers after an export failure", async () => {
  const prototype = Object.getPrototypeOf(
    document.createElementNS("http://www.w3.org/2000/svg", "text")
  )
  vi.spyOn(prototype, "getComputedTextLength")
    .mockReturnValueOnce(900)
    .mockReturnValue(30)
  const create = vi.fn(() => "blob:local")
  const revoke = vi.fn()
  vi.stubGlobal("URL", { createObjectURL: create, revokeObjectURL: revoke })
  vi.stubGlobal(
    "Image",
    class {
      naturalWidth = 540
      naturalHeight = 558
      decode = async () => {}
    }
  )
  const drawImage = vi.fn()
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue({
    drawImage,
  } as unknown as CanvasRenderingContext2D)
  const blob = new Blob(["test"])
  vi.spyOn(HTMLCanvasElement.prototype, "toBlob")
    .mockImplementationOnce((cb) => cb(null))
    .mockImplementation((cb) => cb(blob))
  render(<Maker lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const change = (label: string, value: string) =>
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  expect(screen.getByRole("img").querySelectorAll("polyline")).toHaveLength(2)
  expect(
    screen.getByRole("img").querySelector("text")?.getAttribute("textLength")
  ).toBeTruthy()
  click(m.png)
  expect((await screen.findByRole("alert")).textContent).toBe(m.failed)
  fireEvent.click(screen.getByRole("checkbox"))
  expect(screen.getByRole("img").querySelector("desc")?.textContent).toContain(
    "1 · 24 · 18"
  )
  expect(screen.queryByRole("alert")).toBeNull()
  click(m.png)
  await waitFor(() =>
    expect(downloadBlob).toHaveBeenCalledWith(blob, "line-graph.png")
  )
  expect(revoke).toHaveBeenCalledTimes(2)
  click(m.clear)
  expect(screen.getByText(m.empty)).toBeTruthy()
  click(m.example)
  change(m.title, "X".repeat(46))
  expect(screen.getByRole("alert").textContent).toBe(m.limit)
  expect(screen.getByLabelText(m.title).getAttribute("aria-describedby")).toBe(
    screen.getByRole("alert").id
  )
  change(m.title, "")
  change(m.data, "A,B\nx,1")
  expect(screen.getByRole("alert").textContent).toBe(m.limit)
  change(m.data, "A,B\nx,1\ny,bad")
  expect(screen.getByLabelText(m.data).getAttribute("aria-describedby")).toBe(
    screen.getByRole("alert").id
  )
  expect(screen.getByRole("alert").textContent).toBe(
    m.invalid.replace("{row}", "3")
  )
  change(m.data, "Day,A,B,C,D\nx,1,2,3,4\ny,-1,2,4,5")
  expect(screen.getByRole("img").querySelectorAll("polyline")).toHaveLength(4)
  change(
    m.data,
    "Day,A\n" +
      Array.from({ length: 60 }, (_, i) => "Position " + i + "," + i).join("\n")
  )
  expect(screen.getByRole("img").querySelectorAll("title")).toHaveLength(60)
  change(m.title, "列\u000b車🚆")
  change(m.data, "Day,A\n<script>&\uffffX,999999999.9999\nZero,0")
  click(m.svg)
  const [file, name] = vi.mocked(downloadBlob).mock.calls.at(-1)!
  expect(name).toBe("line-graph.svg")
  const xml = await file.text()
  expect(xml).toContain("&lt;script&gt;&amp; X")
  expect(xml).toContain("列 車🚆")
  expect(xml).toContain("\nZero")
})
