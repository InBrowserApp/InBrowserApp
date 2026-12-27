// @vitest-environment node
import { expect, it, vi } from "vitest"
import { createZip } from "@workspace/archive/write-zip"
import { analyze } from "./history"

const file = (rows: unknown) => new File([JSON.stringify(rows)], "history.json")
const basic = {
  endTime: "2025-01-01 00:00",
  artistName: "Sky",
  trackName: "First",
  msPlayed: 90000,
}
const full = {
  ts: "2024-12-31T23:59:45.700Z",
  master_metadata_album_artist_name: "Sky",
  master_metadata_track_name: "First",
  ms_played: 30000,
  ip_addr: "secret",
  username: "secret",
}
it("combines both exports with UTC boundaries and separates artists sharing a title", async () => {
  const data = await analyze([
    file([full]),
    file([basic, { ...basic, artistName: "Other", msPlayed: 1000 }]),
  ])
  if (typeof data === "string") throw Error(data)
  expect([...data.periods.keys()]).toEqual(["all", "2025", "2024"])
  const total = data.periods.get("all")!
  expect(total).toMatchObject({
    plays: 3,
    time: 121000,
    artists: 2,
    tracks: 2,
    topArtists: [
      ["Sky", 120000],
      ["Other", 1000],
    ],
  })
  expect(total.topTracks[0]).toEqual({
    artist: "Sky",
    title: "First",
    time: 120000,
  })
  expect(data.periods.get("2024")!.months[11]).toBe(30000)
  expect(data.periods.get("2025")!.months[0]).toBe(91000)
  expect(JSON.stringify([...data.periods])).not.toContain("secret")
})
it("groups canonically equivalent artist and track names across exports", async () => {
  const recent = { ...basic, artistName: "Café", trackName: "Été" }
  const extended = {
    ...full,
    master_metadata_album_artist_name: "Cafe\u0301",
    master_metadata_track_name: "E\u0301te\u0301",
  }
  const result = await analyze([file([recent]), file([extended])])
  if (typeof result === "string") throw Error(result)
  expect(result.periods.get("all")).toMatchObject({
    plays: 2,
    artists: 1,
    tracks: 1,
    topArtists: [["Café", 120000]],
    topTracks: [{ artist: "Café", title: "Été", time: 120000 }],
  })
})

it("excludes zero time, malformed dates and nonmusic rows", async () => {
  const rows = [
    null,
    {},
    { ...full, episode_name: "Podcast" },
    { ...full, audiobook_title: "Book" },
    { ...basic, msPlayed: 0 },
    { ...basic, msPlayed: 1.2 },
    { ...basic, endTime: 1 },
    { ...basic, endTime: "2024-02-31 00:30" },
    { ...basic, endTime: "2023-14-02 10:00" },
    { ...basic, endTime: "bad" },
    { ...basic, artistName: null },
    { ...basic, trackName: " " },
  ]
  expect(await analyze([file(rows)])).toBe("empty")
  expect(await analyze([file([basic, ...rows])])).toMatchObject({
    skipped: rows.length,
  })
  expect(await analyze([file({})])).toBe("invalid")
  expect(
    await analyze([
      file([{ ...basic, msPlayed: Number.MAX_SAFE_INTEGER }, basic]),
    ])
  ).toBe("invalid")
})
it("opens only matching music history entries from an account archive", async () => {
  const paths = [
    "Spotify Extended Streaming History/Streaming_History_Audio_2024-2025_0.json",
    "MyData/StreamingHistory_music_0.json",
    "endsong_2.json",
    "StreamingHistory0.json",
    "Spotify/Payments.json",
    "StreamingHistory_podcast_0.json",
  ]
  const zip = await createZip(
    paths.map((path, i) => ({
      path,
      file: i < 4 ? file([basic]) : new File(["private"], "x"),
    })),
    0,
    new AbortController().signal,
    () => {}
  )
  const input = new File([zip], "mydata.zip")
  const data = await analyze([input])
  if (typeof data === "string") throw Error(data)
  expect(data.periods.get("2025")!.plays).toBe(4)
  expect(await analyze([input, file([])])).toBe("invalid")
})
it("rejects music files that resolve to the same archive path", async () => {
  const zip = await createZip(
    [
      { path: "StreamingHistory_music_0.json", file: file([basic]) },
      { path: "./StreamingHistory_music_0.json", file: file([full]) },
    ],
    0,
    new AbortController().signal,
    () => {}
  )
  expect(await analyze([new File([zip], "mydata.zip")])).toBe("invalid")
})
it("limits bytes before reading and bounds the total record count", async () => {
  function sized(size: number) {
    const fake = file([])
    Object.defineProperty(fake, "size", { value: size })
    return fake
  }
  expect(await analyze([sized(32 * 1024 * 1024 + 1)])).toBe("large")
  expect(await analyze(Array(17).fill(sized(32 * 1024 * 1024)))).toBe("large")
  expect(await analyze([file([full]), file(Array(500000).fill(null))])).toBe(
    "large"
  )
})
it("returns a generic worker error for unreadable data", async () => {
  const job = { postMessage: vi.fn(), onmessage: async (_event: unknown) => {} }
  vi.stubGlobal("self", job)
  try {
    await import("../worker")
    await job.onmessage({ data: [new File(["secret"], "invalid.json")] })
    expect(job.postMessage).toHaveBeenCalledWith("invalid")
    await job.onmessage({ data: [file([basic])] })
    expect(job.postMessage).toHaveBeenLastCalledWith(
      expect.objectContaining({ skipped: 0 })
    )
  } finally {
    vi.unstubAllGlobals()
  }
})
