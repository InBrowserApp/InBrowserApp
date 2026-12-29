import { expect, it, vi } from "vitest"
import { createZip } from "@workspace/archive/write-zip"
import { analyze } from "./compare"
const file = (name: string, data: unknown) =>
  new File([JSON.stringify(data)], name)
const followers = file("followers_1.json", [
  { string_list_data: [{ value: "Amy" }] },
  { title: "Sam" },
])
const following = file("following.json", {
  relationships_following: [
    { title: "AMY" },
    { title: "Lee" },
    { string_list_data: [{ value: "river.7" }] },
  ],
})
const part = file("followers_2.json", [{ title: "sam" }, { title: "River.7" }])
const expected = {
  onlyFollowing: ["lee"],
  onlyFollowers: ["sam"],
  mutual: ["amy", "river.7"],
}
it("compares old and current exports and combines split files in any order", async () => {
  expect(await analyze([part, following, followers])).toEqual(expected)
  expect(
    await analyze([
      file("followers.json", { relationships_followers: [] }),
      file("following.json", []),
    ])
  ).toEqual({ onlyFollowing: [], onlyFollowers: [], mutual: [] })
})
it("rejects incomplete and ambiguous sets", async () => {
  for (const files of [
    [part, following],
    [followers],
    [following],
    [following, followers, file("followers_3.json", [])],
  ])
    expect(await analyze(files)).toBe("missing")
  for (const files of [
    [following, following],
    [followers, followers],
    [followers, following, file("followers.json", [])],
    [file("following_2.json", [])],
    [file("other.json", [])],
    [file("following.json", {})],
  ])
    expect(await analyze(files)).toBe("invalid")
})
it("fails closed on malformed records and non-JSON data", async () => {
  for (const row of [
    null,
    7,
    {},
    { string_list_data: [{ value: "Amy" }, { value: "Lee" }] },
    { title: "Lee", string_list_data: "Amy" },
    { title: "=formula" },
    { title: "abc def" },
    { title: "a".repeat(31) },
  ])
    expect(await analyze([following, file("followers.json", [row])])).toBe(
      "invalid"
    )
  await expect(analyze([new File(["{"], "following.json")])).rejects.toThrow(
    SyntaxError
  )
})
async function zip(files: File[]) {
  return new File(
    [
      await createZip(
        files.map((file) => ({ file, path: "export/" + file.name })),
        0,
        new AbortController().signal,
        () => {}
      ),
    ],
    "export.zip"
  )
}
it("ignores unrelated ZIP data and rejects mixed directories", async () => {
  const archive = await zip([
    followers,
    following,
    part,
    new File(["not JSON"], "messages.json"),
  ])
  expect(await analyze([archive])).toEqual(expected)
  expect(
    await analyze([await zip([followers, file("other/following.json", [])])])
  ).toBe("invalid")
})
it("does not silently skip malformed part numbers in ZIP files", async () => {
  for (const name of [
    "followers_0.json",
    "followers_01.json",
    "following_01.json",
  ]) {
    const archive = await zip([
      followers,
      following,
      file(name, [{ title: "Lee" }]),
    ])
    expect(await analyze([archive])).toBe("invalid")
  }
})
it("checks both declared and actual sizes and bounds record count", async () => {
  const huge = file("followers.json", [])
  Object.defineProperty(huge, "size", { value: 64 * 1024 * 1024 + 1 })
  expect(await analyze([huge])).toBe("large")
  expect(
    await analyze([file("followers.json", Array(500001).fill(null))])
  ).toBe("large")
  const archive = await zip([file("followers.json", [])])
  const module = await import("@workspace/archive/zip")
  const reader = await module.openZipArchive(archive)
  const spy = vi.spyOn(module, "openZipArchive").mockResolvedValueOnce({
    ...reader,
    entries: [{ ...reader.entries[0]!, kind: "directory" }, ...reader.entries],
    readEntry: async () => huge,
  })
  try {
    expect(await analyze([archive])).toBe("large")
  } finally {
    spy.mockRestore()
  }
})
it("reads a current following record without using its profile link as a handle", async () => {
  const data = file("following.json", {
    relationships_following: [
      {
        title: "Kai_01",
        string_list_data: [
          {
            href: "https://www.instagram.com/_u/old_handle",
            timestamp: 1700000000,
          },
        ],
      },
    ],
  })
  expect(await analyze([data, file("followers_1.json", [])])).toEqual({
    onlyFollowing: ["kai_01"],
    onlyFollowers: [],
    mutual: [],
  })
})
it("reads plain and /_u/ profile links when a record has no usable username field", async () => {
  const linked = (path: string) => ({
    title: "Display name",
    string_list_data: [
      { href: "https://www.instagram.com/" + path, timestamp: 1730000000 },
    ],
  })
  const result = await analyze([
    file("followers_1.json", [linked("maple_park/"), linked("cobalt.design/")]),
    file("following.json", {
      relationships_following: [
        linked("_u/Maple_Park/?hl=en"),
        linked("_u/pine.forest"),
      ],
    }),
  ])
  expect(result).toMatchObject({
    mutual: ["maple_park"],
    onlyFollowers: ["cobalt.design"],
    onlyFollowing: ["pine.forest"],
  })
})
it("does not turn unrelated links into Instagram handles", async () => {
  for (const href of [
    "https://www.instagram.com/_u/",
    "https://www.instagram.com/explore/",
    "https://www.instagram.com/..",
    "https://www.instagram.com/foo..bar/",
    "https://example.org/other",
    "https://www.instagram.com/p/example/",
    "https://instagram.com.example.org/fake",
  ]) {
    expect(
      await analyze([
        file("followers_1.json", [{ string_list_data: [{ href }] }]),
        following,
      ])
    ).toBe("invalid")
  }
})
