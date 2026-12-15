import { expect, test } from "vitest"
import { aspectRatio, dimension, scaleSize } from "./dimensions"

test("reads local digits, grouping and full-width numerals", () => {
  expect(dimension("1.920", "de")).toBe(1920n)
  expect(dimension("١٠٨٠", "ar")).toBe(1080n)
  expect(dimension(" １９２０ ", "ja")).toBe(1920n)
  for (const text of ["", " ", "-1", "0", "2.2", "1e6", "width"]) {
    expect(dimension(text, "en")).toBeNull()
  }
})

test("reduces a resolution without assuming a standard frame", () => {
  expect(aspectRatio(3440n, 1440n)).toEqual({ width: 43n, height: 18n })
  expect(aspectRatio(1080n, 1920n)).toEqual({ width: 9n, height: 16n })
})

test("calculates from either side and rounds half pixels up", () => {
  const ratio = aspectRatio(1920n, 1080n)
  expect(scaleSize(ratio, "height", 720n)).toEqual({
    width: 1280n,
    height: 720n,
    rounded: false,
  })
  expect(scaleSize(ratio, "width", 1000n)).toEqual({
    width: 1000n,
    height: 563n,
    rounded: true,
  })
  expect(scaleSize(ratio, "width", 1008n)).toEqual({
    width: 1008n,
    height: 567n,
    rounded: false,
  })
  expect(scaleSize(ratio, "height", 4n)).toEqual({
    width: 7n,
    height: 4n,
    rounded: true,
  })
})

test("keeps at least one pixel and avoids floating point error", () => {
  expect(scaleSize(aspectRatio(7n, 1n), "width", 1n)).toEqual({
    width: 1n,
    height: 1n,
    rounded: true,
  })
  expect(scaleSize(aspectRatio(3n, 2n), "width", 9007199254740993n)).toEqual({
    width: 9007199254740993n,
    height: 6004799503160662n,
    rounded: false,
  })
})
