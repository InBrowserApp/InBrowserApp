import { expect, test } from "vitest"
import { analyze } from "./flows"
import { layout, labelWidth, labelHeight } from "./layout"
import m from "../messages/en.json"

function diagram(text: string, lang = "en") {
  const data = analyze(text, "", lang)
  if (data.kind !== "valid") throw Error(data.kind)
  return data
}

test("merges repeated flows and accounts for decimal values at the intermediate node", () => {
  const data = diagram("A\tB\t0,1\nA [0,2] B\nB [0,3] b", "de")
  expect(data.flows.map((f) => f.label)).toEqual(["0,3", "0,3"])
  expect(data.nodes[1]).toMatchObject({
    name: "B",
    net: "0",
    incoming: "0,3",
    outgoing: "0,3",
    mismatch: false,
  })
  expect(data.nodes[2]?.name).toBe("b")
  expect(diagram("X [٢٠٫٥] Y", "ar").flows[0]?.value).toBe(20.5)
  const max = diagram(Array(32).fill("A [999999999999.9999] B").join("\n"))
  expect(max.nodes[1]?.incoming).toBe("31999999999999.9968")
})
test("identifies surplus and deficit while allowing endpoints to differ", () => {
  const data = diagram("A [20] B\nB [15] C\nC [17] D")
  expect(data.nodes.map((n) => [n.net, n.mismatch])).toEqual([
    ["-20", false],
    ["+5", true],
    ["-2", true],
    ["+17", false],
  ])
  expect(data.nodes.map((n) => n.label)).toEqual(["20", "20", "17", "17"])
})
test("returns original line numbers for bad flows, self loops and longer cycles", () => {
  for (const bad of [
    "X[4",
    "X[2]Y[3]Z",
    "X[]Y",
    "X\tY\t2\t",
    "X\t \t2",
    " [5] Y",
    "X[0]Y",
    "X[-1]Y",
    "X[1,000]Y",
    "X[1e2]Y",
    "X[0.00001]Y",
    "X[1000000000000]Y",
  ]) {
    expect(analyze("X [4] Y\r\n\r\n" + bad, "", "en")).toEqual({
      kind: "invalid",
      line: 3,
    })
  }
  expect(analyze("X [1] X", "", "en")).toEqual({ kind: "cycle", line: 1 })
  expect(analyze("A[1]B\nB[1]C\nC[1]D\nD[1]A", "", "en")).toEqual({
    kind: "cycle",
    line: 4,
  })
  expect(analyze(" \n", "", "en").kind).toBe("empty")
})
test("bounds user data, visible stages and title separately", () => {
  for (const text of [
    "x".repeat(5001),
    "x".repeat(25) + "[1]A",
    "A[1]" + "🚆".repeat(25),
    Array(33).fill("A[1]B").join("\n"),
    Array.from({ length: 24 }, (_, i) => "X[2]" + i).join("\n"),
    "A[1]B\nB[2]C\nC[2]D\nD[2]E\nE[2]F\nF[2]G",
  ]) {
    expect(analyze(text, "", "en")).toEqual({ kind: "limit", field: "data" })
  }
  expect(analyze("", "x".repeat(91), "en")).toEqual({
    kind: "limit",
    field: "title",
  })
  expect(analyze("A[1]B", "🚆".repeat(45), "en").kind).toBe("valid")
})
test("uses a single scale for nodes and flow paths, including long connections", () => {
  const { boxes, bands } = layout(diagram(m.sample))
  expect(boxes[1]?.height).toBe(300)
  for (const { value, d } of bands) {
    const coordinates = d.match(/[\d.]+/g)!.map(Number)
    const sourceWidth = coordinates.at(-1)! - coordinates[1]!
    const targetWidth = coordinates[9]! - coordinates[7]!
    expect(sourceWidth).toBeCloseTo((value * 300) / 4000)
    expect(targetWidth).toBeCloseTo(sourceWidth)
  }
  const graph = diagram("A[20]D\nA[10]B\nB[5]C\nC[5]D\nE[10]B\nE[10]C")
  const routed = layout(graph)
  expect(graph.nodes.map((n) => n.stage)).toEqual([0, 3, 1, 2, 0])
  expect(routed.bands[0]!.d.match(/C/g)).toHaveLength(6)
  expect(routed.bands[0]!.d).not.toContain("NaN")
  expect(layout(diagram("A[1]B")).boxes[0]?.height).toBe(300)
})

test("keeps bypasses outside neighboring labels including both edges of the label", () => {
  const data = diagram("A[1]B\nB[1]C\nA[1]D\nX0[25]D\nA[5]Y1\nA[5]Y2\nX3[100]C")
  const { boxes, bands } = layout(data)
  const label = boxes[1]!
  const band = bands.find((b) => data.nodes[b.target]!.name === "Y1")!
  const upper = band.d.split(" L")[0]!.split(" C")[1]!.split(" ").map(Number)
  const [left, top] = upper.slice(-2)
  expect(left).toBeLessThan(label.x - labelWidth / 2)
  const bottom = Number(band.d.split(" L").at(-2)!.split(" ")[1])
  expect(bottom).toBeGreaterThan(top!)
  expect(bottom).toBeLessThan(label.y - labelHeight / 2)
  expect(band.d).toContain(` L${label.x} ${top} L${2 * label.x - left!} ${top}`)
})
