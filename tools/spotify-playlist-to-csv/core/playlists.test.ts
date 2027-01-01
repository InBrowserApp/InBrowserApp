// @vitest-environment node
import { expect, it, vi } from "vitest"
import { readCsvRows } from "@workspace/record-csv"
import { createZip } from "@workspace/archive/write-zip"
import { convert } from "./playlists"
const file = (playlists: unknown[]) =>
  new File([JSON.stringify({ playlists })], "Playlist1.json")
const track = {
  trackName: 'Rain, "雨"',
  artistName: "=1+1",
  albumName: "A;@B",
  trackUri: "spotify:track:123",
}
const list = {
  name: "@Morning",
  description: "private",
  items: [{ track, addedDate: "2025-01-02" }, null, { track }],
}
it("keeps positions and separate identities across split files with duplicate names", async () => {
  const result = await convert([
    file([list]),
    file([
      { items: [] },
      {
        name: list.name,
        items: [
          { episode: { episodeName: "Five", showName: "Talk" } },
          { localTrack: { trackName: "Demo", path: "private" } },
          { audiobook: { audiobookName: "Book", authorName: "Writer" } },
        ],
      },
    ]),
  ])
  if ("error" in result) throw Error(result.error)
  const [all, a, b] = result.groups
  expect(all!.total).toBe(6)
  const csv = await all!.file.text()
  expect(csv).not.toContain("private")
  expect(readCsvRows(csv).slice(1)).toEqual([
    [
      "1",
      "'@Morning",
      "1",
      "track",
      track.trackName,
      "'=1+1",
      "A;'@B",
      "2025-01-02",
      track.trackUri,
    ],
    ["1", "'@Morning", "2", "unknown", "", "", "", "", ""],
    [
      "1",
      "'@Morning",
      "3",
      "track",
      track.trackName,
      "'=1+1",
      "A;'@B",
      "",
      track.trackUri,
    ],
    ["2", "'@Morning", "1", "episode", "Five", "Talk", "", "", ""],
    ["2", "'@Morning", "2", "localTrack", "Demo", "", "", "", ""],
    ["2", "'@Morning", "3", "audiobook", "Book", "Writer", "", "", ""],
  ])
  expect(a!.preview[0]).toEqual(["'@Morning", "1", track.trackName, "'=1+1"])
  expect(readCsvRows(await b!.file.text())).toEqual([
    readCsvRows(csv)[0],
    ...readCsvRows(csv).slice(4),
  ])
})
it("reads only playlist files from ZIPs and rejects ambiguous paths", async () => {
  async function archive(path: string) {
    const zip = await createZip(
      [
        { path: "Data/Playlist1.json", file: file([list]) },
        { path, file: file([list]) },
      ],
      0,
      new AbortController().signal,
      () => {}
    )
    return new File([zip], "Data.zip")
  }
  expect(await convert([await archive("StreamingHistory.json")])).toMatchObject(
    { groups: [{ total: 3 }] }
  )
  expect(await convert([await archive("./Data/Playlist1.json")])).toEqual({
    error: "error",
  })
})
it("allows only complete exports within resource limits", async () => {
  for (const f of [
    new File([], "other.txt"),
    new File(["[]"], "wrong.json"),
    file([{}]),
  ])
    expect(await convert([f])).toEqual({ error: "error" })
  for (const f of [
    file(Array(5001).fill(null)),
    file([{ items: Array(250001).fill(null) }]),
    file([{ items: [null], name: "x".repeat(1025) }]),
    file([{ items: Array(40000).fill(null), name: "歌".repeat(1024) }]),
    ...["Data.zip", "Playlist.json"].map((n) =>
      Object.defineProperty(new File([], n), "size", {
        value: 600 * 1024 * 1024,
      })
    ),
  ])
    expect(await convert([f])).toEqual({ error: "large" })
  expect(await convert([file([])])).toEqual({ error: "empty" })
})
it("keeps the first item of later batches protected", async () => {
  const result = await convert([
    file([{ items: Array(1001).fill({ track }) }, list]),
  ])
  if ("error" in result) throw Error(result.error)
  expect(result.groups[0]!.preview).toHaveLength(10)
  expect(readCsvRows(await result.groups[0]!.file.text())[1001]?.[5]).toBe(
    "'=1+1"
  )
})
it("returns a generic worker error for unreadable data", async () => {
  const job = { postMessage: vi.fn(), onmessage: async (_event: unknown) => {} }
  vi.stubGlobal("self", job)
  try {
    await import("../convert.worker")
    await job.onmessage({ data: [new File(["secret"], "invalid.json")] })
    expect(job.postMessage).toHaveBeenCalledWith({ error: "error" })
    await job.onmessage({ data: [file([list])] })
    expect(job.postMessage).toHaveBeenLastCalledWith(
      expect.objectContaining({ groups: expect.any(Array) })
    )
  } finally {
    vi.unstubAllGlobals()
  }
})

it("rejects dense ignored metadata before allocating the parsed tree", async () => {
  const dense = new File(
    ['{"playlists":[],"metadata":[', "[],".repeat(600000), "0]}"],
    "Playlist1.json"
  )
  const parse = vi.spyOn(JSON, "parse")
  try {
    const result = await convert([dense])
    expect(parse).not.toHaveBeenCalled()
    expect(result).toEqual({ error: "large" })
  } finally {
    parse.mockRestore()
  }
})
