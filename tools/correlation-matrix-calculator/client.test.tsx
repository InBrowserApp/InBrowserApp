import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { analyze, exportMatrix } from "./core/matrix"
import Calculator from "./client"
import m from "./messages/en.json"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(cleanup)
const parse = (s: string) => analyze(s, true, "pearson", "en")

test("uses only complete pairs, identifies constants and keeps a numeric zero", () => {
  const result = parse("A,B,C,D,E\n1,3,1,7,1\n2,2,0,7,\n3,1,1,7,")
  expect(result.matrix?.[0]).toEqual([
    { n: 3, r: 1 },
    { n: 3, r: -1 },
    { n: 3, r: 0 },
    { n: 3, r: null },
    { n: 1, r: null },
  ])
  expect(result.matrix?.[1]?.[0]).toEqual(result.matrix?.[0]?.[1])
  expect(result.matrix?.[3]?.[3]?.r).toBeNull()
  expect(parse(m.sample).matrix?.[0]?.[1]?.r).toBeCloseTo(0.95053126773, 10)
})

test("ranks after removing missing observations and averages ties", () => {
  const m1 = analyze(m.sample, true, "spearman", "en").matrix!
  expect(m1[0]![1]!.r).toBeCloseTo(0.92763365704, 10)
  expect(m1[0]![3]!.n).toBe(5)
  const m2 = analyze("1\t1\n2\t\n4\t2\n5\t3", false, "spearman", "en")
  expect(m2.names).toEqual(["A", "B"])
  expect(m2.matrix![0]![1]).toEqual({ n: 3, r: 1 })
})

test("parses quoted names, localized decimals and large or small scales", () => {
  const local = analyze('"X;1";Y\n1,5;−3,5\n2,5;−2,5', true, "pearson", "de")
  for (const delimiter of [";", "\t"]) {
    const text = "1,2;2,3\n2,3;3,4".replaceAll(";", delimiter)
    expect(analyze(text, false, "pearson", "de").matrix?.[0]?.[1]?.r).toBe(1)
  }
  expect(
    parse("X,Y\n99999999999999.1,1\n99999999999999.2,2\n99999999999999.3,3")
      .matrix![0]![1]!.r
  ).toBeCloseTo(1, 14)
  expect(local.names).toEqual(["X;1", "Y"])
  expect(local.matrix?.[0]?.[1]?.r).toBe(1)
  expect(parse("X,Y\n1e150,1e-150\n2e149,2e-150").matrix![0]![1]!.r).toBe(-1)
  expect(
    parse("A,B\n123456789000001,1\n123456789000002,2\n123456789000003,3")
      .matrix![0]![1]!.r
  ).toBe(1)
})

test("reports malformed, oversized and ambiguous input", () => {
  expect(parse("").error).toBe("empty")
  for (const s of [
    '"X,Y\n1,2\n3,4',
    ",,",
    "A,B\n1,2",
    "A,B\n1,2\n3,4,5",
    "A\n1\n2",
    Array(3)
      .fill("a,".repeat(16) + "x")
      .join("\n"),
  ])
    expect(parse(s).error).toBe("shape")
  for (const name of ["A", "", "x".repeat(41), '"x\ny"'])
    expect(parse("A," + name + "\n1,2\n3,4").error).toBe("names")
  for (const bad of [
    "x",
    "1234567890123456",
    "1e-170",
    "1e180",
    "9".repeat(513),
  ])
    expect(parse("X,Y\n1,2\n3," + bad)).toEqual({
      error: "invalid",
      row: 3,
      column: 2,
    })
  expect(parse("x".repeat(200001)).error).toBe("limit")
  expect(parse("A,B\n" + "1,2\n".repeat(2001)).error).toBe("limit")
})

test("escapes spreadsheet formulas, preserves negative coefficients, and exports empty undefined cells", () => {
  const result = parse("=X,Y,Z\n1,2,3\n2,1,3")
  const files = exportMatrix(result.names!, result.matrix!, "en")
  expect(files.csv).toBe(",'=X,Y,Z\r\n'=X,1,-1,\r\nY,-1,1,\r\nZ,,,")
  expect(files.copy).toContain("'=X\t1\t-1\t")
  const zero = parse("X,Y\n1,1\n2,0\n3,1")
  expect(exportMatrix(zero.names!, zero.matrix!, "en").copy).toContain(
    "X\t1\t0"
  )
})

test("updates the matrix, clears stale actions and restores the example", async () => {
  render(<Calculator lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  expect(screen.getAllByText("0.951")).toHaveLength(2)
  click(m.spearman)
  expect(screen.getAllByText("0.928")).toHaveLength(2)
  click(m.download)
  const [blob, name] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(name).toBe("spearman-correlation.csv")
  expect(await blob.text()).toContain("0.92763366")
  click(m.clear)
  expect(screen.queryByRole("table")).toBeNull()
  fireEvent.click(screen.getByLabelText(m.header))
  const fill = (value: string) =>
    fireEvent.change(screen.getByLabelText(m.data), { target: { value } })
  fill("1,1,5\n2,0,5\n3,1,5")
  expect(screen.getAllByText("—")).toHaveLength(5)
  expect(screen.getAllByText("0")).toHaveLength(2)
  fill("1,2\n3")
  expect(screen.getByRole("alert").textContent).toBe(m.shape)
  fill("1,2\n3,bad")
  expect(screen.getByRole("alert").textContent).toContain("row 2, column 2")
  click(m.clear)
  click(m.example)
  expect(screen.getByRole("table")).toBeTruthy()
})

test("reports original row numbers and guards formulas after alternate delimiters", () => {
  expect(parse("X,Y\n1,2\n\n3,error")).toEqual({
    error: "invalid",
    row: 4,
    column: 2,
  })
  expect(parse("sep=;\nX;Y\n1;2\n3;bad")).toEqual({
    error: "invalid",
    row: 4,
    column: 2,
  })
  const data = parse('X,"Y;=1+1;Z"\n1,2\n2,1')
  const files = exportMatrix(data.names!, data.matrix!, "en")
  expect(files.csv).toContain("Y;'=1+1;Z")
  expect(files.copy).toContain("Y;'=1+1;Z")
})
