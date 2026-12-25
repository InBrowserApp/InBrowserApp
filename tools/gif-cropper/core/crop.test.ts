import { expect, test } from "vitest"
import { centered, fields, percent, rectangle, selection } from "./crop"

const size = { width: 641, height: 360 }
test("centers the default crop and largest square on odd sizes", () => {
  expect(centered(size)).toEqual({
    x: "64",
    y: "36",
    width: "512",
    height: "288",
  })
  expect(centered(size, true)).toEqual({
    x: "140",
    y: "0",
    width: "360",
    height: "360",
  })
  expect(centered({ width: 1, height: 2 })).toEqual({
    x: "0",
    y: "0",
    width: "1",
    height: "1",
  })
})
test("accepts localized digits and rejects partial or out-of-bounds coordinates", () => {
  const values = { x: "٦٤٠", y: "٣٥٩", width: "١", height: "١" }
  expect(rectangle(size, values, "ar")).toEqual({
    x: 640,
    y: 359,
    width: 1,
    height: 1,
  })
  for (const patch of [
    { x: "-1" },
    { width: "0" },
    { x: "" },
    { height: "1.2" },
    { y: "360" },
    { x: "641" },
    { width: "1e1" },
    { height: "0" },
  ])
    expect(rectangle(size, { ...values, ...patch }, "ar")).toBe(
      Object.keys(patch)[0]
    )
})
test("round trips pixel edges and keeps tiny pointer selections inside the image", () => {
  for (const crop of [
    { x: 0, y: 1, width: 641, height: 359 },
    { x: 301, y: 0, width: 4, height: 7 },
    { x: 640, y: 359, width: 1, height: 1 },
  ]) {
    expect(selection(size, percent(size, crop))).toEqual(fields(crop))
  }
  expect(
    selection(size, { x: 99.999, y: 99.999, width: 0.001, height: 0.001 })
  ).toEqual({ x: "640", y: "359", width: "1", height: "1" })
})
