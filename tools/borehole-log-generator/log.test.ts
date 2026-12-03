import { expect, it } from "vitest"
import { readLog } from "./log"

it("sorts layers and samples, accepts quoted CSV and TSV, and keeps real gaps", () => {
  const parsed = readLog(
    'top,bottom,description\n2,4,"Clay, stiff"\n0,1,Sand',
    "depth\tlabel\n3\tS2\n0.25\tS1"
  )
  expect(parsed.log?.depth).toBe(4)
  expect(parsed.log?.layers).toMatchObject([
    { top: 0, bottom: 1, description: "Sand" },
    { top: 2, bottom: 4, description: "Clay, stiff" },
  ])
  expect(parsed.log?.samples).toEqual([
    { depth: 0.25, label: "S1" },
    { depth: 3, label: "S2" },
  ])
})

it("reports the table and row for overlapping layers or out-of-range samples", () => {
  const layers = "top,bottom,description\n0,4,Sand"
  expect(readLog(layers + "\n3,8,Clay", "").problem).toEqual({
    table: "layers",
    key: "overlap",
    row: 3,
  })
  expect(readLog(layers, "depth,label\n5,S1").problem).toEqual({
    table: "samples",
    key: "outside",
    row: 2,
  })
  expect(readLog(layers, "depth,label\n-1,S1").problem).toEqual({
    table: "samples",
    key: "invalidRow",
    row: 2,
  })
  expect(readLog("first,last,material\n0,4,Sand", "").problem).toEqual({
    table: "layers",
    key: "columns",
  })
  expect(readLog(layers, "depth,label\n").log?.samples).toEqual([])
})
