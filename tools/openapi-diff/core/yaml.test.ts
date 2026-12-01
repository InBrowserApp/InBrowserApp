import { expect, it } from "vitest"

import { displayYaml, readYaml } from "./yaml"

it("displays large integers without rounding and aligns unordered mapping keys", () => {
  const source =
    "z: !!int -0x20000000000001\na: 9007199254740993\nb: book\nc: 12"
  const value = readYaml(source)
  expect(value).toMatchObject({
    z: -9007199254740993n,
    a: 9007199254740993n,
    b: "book",
    c: 12,
  })
  expect(displayYaml(value)).toBe(
    "a: 9007199254740993\nb: book\nc: 12\nz: -9007199254740993"
  )
})
