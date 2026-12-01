import { expect, it } from "vitest"

import { byteSizes, formatForFile, outputFile } from "./formats"

it("detects supported extensions from actual local filenames", () => {
  expect(formatForFile("index.HTML")).toBe("html")
  expect(formatForFile("main.css")).toBe("css")
  expect(formatForFile("app.mjs")).toBe("javascript")
  expect(formatForFile("app.ts")).toBeUndefined()
  expect(formatForFile("README")).toBeUndefined()
  expect(formatForFile("style.constructor")).toBeUndefined()
})

it("keeps compatible source extensions and produces a single min suffix", () => {
  expect(outputFile("javascript", "app.min.mjs")).toEqual({
    name: "app.min.mjs",
    mime: "text/javascript",
  })
  expect(outputFile("css", "style.txt")).toEqual({
    name: "style.min.css",
    mime: "text/css",
  })
  expect(outputFile("html")).toEqual({
    name: "code.min.html",
    mime: "text/html",
  })
})

it("calculates source and result UTF-8 byte sizes", () => {
  expect(byteSizes("é é", "éé")).toEqual({
    original: 5,
    minified: 4,
    reduction: 0.2,
  })
  expect(byteSizes("", "")).toEqual({ original: 0, minified: 0, reduction: 0 })
})
