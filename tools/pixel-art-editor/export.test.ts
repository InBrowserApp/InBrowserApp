import { expect, it } from "vitest"
import { exportDrawing, framePixels } from "./export"
import { blankProject } from "./project"

function fixture() {
  const project = blankProject({
    width: 2,
    height: 1,
    fps: 8,
    palette: ["#9f3284", "#277649"],
  })
  project.frames = [
    { id: 1, cells: [1, 0] },
    { id: 2, cells: [0, 2] },
  ]
  return project
}

it("preserves exact RGBA colors and scales pixels without interpolation", () => {
  const project = fixture()
  const rgba = framePixels(project, project.frames[0]!.cells, 2)
  const row = [159, 50, 132, 255, 159, 50, 132, 255, 0, 0, 0, 0, 0, 0, 0, 0]
  expect(Array.from(rgba)).toEqual([...row, ...row])
})

it("encodes a looping APNG with both scaled frame records", async () => {
  const { blob, name } = await exportDrawing(fixture(), 2, 0, "apng")
  expect(name).toBe("pixel-animation.apng")
  const data = await blob.arrayBuffer()
  const view = new DataView(data)
  expect(view.getUint32(16)).toBe(4)
  expect(view.getUint32(20)).toBe(2)
  expect(view.getUint32(41)).toBe(2)
  expect(view.getUint32(45)).toBe(0)
  const partTypes = new TextDecoder().decode(data)
  expect(partTypes.match(/fcTL/g)).toHaveLength(2)
  expect(partTypes).toContain("fdAT")
})

it("encodes a GIF with an animation loop and both frame delays", async () => {
  const { blob, name } = await exportDrawing(fixture(), 1, 0, "gif")
  expect(name).toBe("pixel-animation.gif")
  const data = new Uint8Array(await blob.arrayBuffer())
  expect(new TextDecoder().decode(data.subarray(0, 6))).toBe("GIF89a")
  const delays = [...data.entries()]
    .filter(([index, value]) => value === 0x21 && data[index + 1] === 0xf9)
    .map(([index]) => data[index + 4])
  expect(delays).toEqual([13, 12])
  expect(new TextDecoder().decode(data)).toContain("NETSCAPE2.0")
})
