import { describe, expect, it } from "vitest"

import { comparePermissions } from "./compare"

const rule = (
  name: string,
  minApi: number | null = null,
  attributes: { name: string; value: string }[] = []
) => ({
  name,
  minApi,
  attributes,
})

describe("comparePermissions", () => {
  it("separates added, removed, changed and unchanged permission names", () => {
    const before = [
      rule("NETWORK"),
      rule("CAMERA"),
      rule("EXTERNAL", null, [{ name: "maxSdkVersion", value: "32" }]),
    ]
    const after = [
      rule("NETWORK"),
      rule("EXTERNAL", null, [{ name: "maxSdkVersion", value: "28" }]),
      rule("NOTIFICATIONS"),
    ]
    const compared = comparePermissions(before, after)
    expect(compared).toMatchObject({
      added: [{ name: "NOTIFICATIONS" }],
      removed: [{ name: "CAMERA" }],
      changed: [
        {
          name: "EXTERNAL",
          older: [{ attributes: [{ name: "maxSdkVersion", value: "32" }] }],
          newer: [{ attributes: [{ name: "maxSdkVersion", value: "28" }] }],
        },
      ],
      unchanged: 1,
    })
    expect(comparePermissions(after, before)).toMatchObject({
      added: [{ name: "CAMERA" }],
      removed: [{ name: "NOTIFICATIONS" }],
      unchanged: 1,
    })
  })

  it("compares all conditions for each permission independently of order and duplicate declarations", () => {
    const sdk23 = rule("VIBRATE", 23)
    const bound = rule("VIBRATE", null, [
      { name: "maxSdkVersion", value: "31" },
    ])
    const unrestricted = rule("VIBRATE")
    expect(comparePermissions([sdk23, bound, sdk23], [bound, sdk23])).toEqual({
      added: [],
      removed: [],
      changed: [],
      unchanged: 1,
      hasReferences: false,
    })
    expect(comparePermissions([sdk23, bound], [unrestricted])).toMatchObject({
      changed: [
        {
          name: "VIBRATE",
          older: [sdk23, bound].map(({ minApi, attributes }) => ({
            minApi,
            attributes,
          })),
          newer: [{ minApi: null, attributes: [] }],
        },
      ],
      unchanged: 0,
    })
    expect(comparePermissions([sdk23], [unrestricted]).changed).toHaveLength(1)
  })

  it("supports manifests without permissions", () => {
    expect(comparePermissions([], [])).toEqual({
      added: [],
      removed: [],
      changed: [],
      unchanged: 0,
      hasReferences: false,
    })
  })

  it("identifies Android resource references on either side", () => {
    const compiled = rule("CAMERA", null, [
      { name: "maxSdkVersion", value: "@0x7f010000" },
    ])
    const text = rule("CAMERA", null, [
      { name: "maxSdkVersion", value: "@integer/sdk_limit" },
    ])
    expect(comparePermissions([compiled], [compiled])).toMatchObject({
      unchanged: 1,
      hasReferences: true,
    })
    expect(comparePermissions([], [text]).hasReferences).toBe(true)
  })
})
