import { expect, test } from "vitest"

import { selectedPages } from "./pages"

test("uses original page order and combines overlapping ranges", () => {
  expect(selectedPages(" ", 4)).toEqual([0, 1, 2, 3])
  expect(selectedPages("３—５、１，４", 6)).toEqual([0, 2, 3, 4])
  expect(selectedPages("١، ۳–۵", 6)).toEqual([0, 2, 3, 4])
})

test.each(["0", "4-3", "2-7", "3,", "start"])(
  "rejects invalid selection %s",
  (value) => {
    expect(selectedPages(value, 5)).toBeNull()
  }
)
