import { Buffer } from "node:buffer"
import { inflateSync } from "node:zlib"
import { expect, test } from "vitest"
import { exportSvg } from "@workspace/dxf-drawing/vector"
import { plotLayout, plotPdf } from "./plot"

test("plots the drawing as vector paths on a landscape A3 sheet", async () => {
  const drawing = exportSvg(
    {
      millimetersPerUnit: 1,
      layers: [
        {
          name: "Profile",
          label: "Profile",
          color: "#000000",
          visible: true,
          bounds: { x1: 0, y1: 0, x2: 100, y2: 50 },
          content:
            '<path d="M0 0 L100 -50" stroke="#000000" fill="none" vector-effect="non-scaling-stroke"/>' +
            '<path d="M50 -25 h0" stroke="#000000" fill="none" stroke-linecap="round" stroke-width="2"/>',
        },
      ],
    },
    new Set(["Profile"])
  )!
  const preview = plotLayout(drawing, "a3")
  const pdf = Buffer.from(await (await plotPdf(drawing, "a3")).arrayBuffer())
  const source = pdf.toString("latin1")
  const page = /\/MediaBox \[0 0 ([\d.]+) ([\d.]+)\]/.exec(source)

  expect(Number(page?.[1])).toBeCloseTo((420 * 72) / 25.4, 1)
  expect(Number(page?.[2])).toBeCloseTo((297 * 72) / 25.4, 1)

  expect(Number(page?.[1])).toBeCloseTo((preview.width * 72) / 96, 4)
  expect(Number(page?.[2])).toBeCloseTo((preview.height * 72) / 96, 4)

  const start = pdf.indexOf("stream\n") + "stream\n".length
  const end = pdf.indexOf("\nendstream", start)
  const commands = inflateSync(pdf.subarray(start, end)).toString("ascii")
  expect(commands).toMatch(/\bm\n/)
  expect(commands).toMatch(/\bl\n/)
  expect(commands).toMatch(/\bS\n/)
  expect(source).not.toContain("/Subtype /Image")
})
