// @vitest-environment node
import { expect, it, vi } from "vitest"
import { readCsvRows } from "@workspace/record-csv"
import { createZip } from "@workspace/archive/write-zip"
import { convert } from "./history"

const file = (rows: unknown) => new File([JSON.stringify(rows)], "history.json")
const basic = {
  endTime: "2025-02-28 12:30",
  trackName: 'Sea, "雨"',
  artistName: "@Studio",
  msPlayed: 0,
}
const full = {
  ts: "2024-02-29T23:00:05.600Z",
  ms_played: 17200,
  ip_addr: "private",
  platform: "private",
  username: "private",
  conn_country: "private",
}
async function read(files: File[]) {
  const result = await convert(files)
  if ("error" in result) throw Error(result.error)
  return { ...result, csv: await result.file.text() }
}
it("preserves repeated plays and missing metadata while excluding account and device data", async () => {
  const data = await read([
    file([basic, basic]),
    file([
      full,
      {
        ...full,
        master_metadata_track_name: "Tune",
        master_metadata_album_artist_name: "Band",
        master_metadata_album_album_name: "A;=1",
        spotify_track_uri: "spotify:track:123",
      },
    ]),
  ])
  expect(data.total).toBe(4)
  expect(data.csv.split("\r\n").slice(1)).toEqual([
    '2025-02-28T12:30:00Z,track,"Sea, ""雨""","\'@Studio",,0,',
    '2025-02-28T12:30:00Z,track,"Sea, ""雨""","\'@Studio",,0,',
    full.ts + ",unknown,,,,17200,",
    full.ts + ",track,Tune,Band,A;'=1,17200,spotify:track:123",
    "",
  ])
  expect(JSON.stringify(data)).not.toContain("private")
})
it("identifies standard and extended episodes and audiobook chapters", async () => {
  const data = await read([
    file([
      {
        endTime: basic.endTime,
        msPlayed: 0,
        episodeName: "Pilot",
        podcastName: "Talk",
      },
      {
        ...full,
        episode_name: "Next",
        episode_show_name: "Talk",
        spotify_episode_uri: "spotify:episode:x",
      },
      {
        ...full,
        audiobook_title: "Book",
        audiobook_chapter_title: "Start",
        audiobook_chapter_uri: "spotify:chapter:x",
      },
    ]),
  ])
  expect(data.csv).toContain(",episode,Pilot,Talk,,0,")
  expect(data.csv).toContain(",episode,Next,Talk,,17200,spotify:episode:x")
  expect(data.csv).toContain(",chapter,Start,,Book,17200,spotify:chapter:x")
})
it("ignores malformed and mismatched URIs without losing the track metadata", async () => {
  const track = {
    ...full,
    master_metadata_track_name: "Tune",
    master_metadata_album_artist_name: "Band",
  }
  const { csv } = await read([
    file([
      {
        ...track,
        spotify_track_uri: "spotify:track:123",
        spotify_episode_uri: "bad",
        episode_name: {},
        episode_show_name: "  ",
        audiobook_chapter_title: "\t",
        audiobook_title: 42,
        audiobook_chapter_uri: "spotify:track:123",
      },
      { ...track, spotify_track_uri: "spotify:episode:abc" },
    ]),
  ])
  const [, ...plays] = readCsvRows(csv)
  expect(plays).toEqual([
    [full.ts, "track", "Tune", "Band", "", "17200", "spotify:track:123"],
    [full.ts, "track", "Tune", "Band", "", "17200", ""],
  ])
})
it("counts invalid dates and durations separately from zero plays", async () => {
  const data = await read([
    file([
      null,
      {},
      { ...basic, endTime: "2025-02-29 00:00" },
      { ...full, ts: "2025-01-01T25:00:00Z" },
      { ...full, ts: "yesterday" },
      { ...basic, msPlayed: -1 },
      { ...basic, msPlayed: 0.5 },
      basic,
    ]),
  ])
  expect(data).toMatchObject({ total: 1, skipped: 7 })
  expect(await convert([file([])])).toEqual({ error: "empty", skipped: 0 })
  expect(await convert([file({})])).toEqual({ error: "error" })
})
it("limits only the preview and preserves records at a batch boundary", async () => {
  const title = "x".repeat(510) + "🎶abc"
  const data = await read([
    file(Array(999).fill({ ...basic, trackName: title })),
  ])
  expect(data.preview).toHaveLength(10)
  expect(data.preview[0]![1]).toBe("x".repeat(510) + "…")
  expect(data.csv).toContain(title)
  expect(data.csv.trim().split("\r\n")).toHaveLength(1000)
})
it("opens only matching audio history entries from an account archive", async () => {
  const history = [
    {
      path: "Spotify Extended Streaming History/Streaming_History_Audio_2024-2025_0.json",
      file: file([full]),
    },
    { path: "MyData/StreamingHistory_music_0.json", file: file([basic, null]) },
    { path: "endsong_2.json", file: file([full]) },
    {
      path: "Streaming_History_Video_2024_0.json",
      file: file([{ ...full, episode_name: "Video only" }]),
    },
    { path: "StreamingHistory0.json", file: file([basic]) },
    {
      path: "StreamingHistory_podcast_0.json",
      file: file([{ ...full, episode_name: "Pilot" }]),
    },
  ]
  const zip = await createZip(
    [
      ...history,
      { path: "Spotify/Payments.json", file: new File(["private"], "x") },
    ],
    6,
    new AbortController().signal,
    () => {}
  )
  const input = new File([zip], "mydata.zip")
  const data = await read([input])
  const direct = await read(
    history.map(({ file, path }) => new File([file], path.split("/").pop()!))
  )
  expect(data).toMatchObject({
    total: 5,
    skipped: 1,
    preview: direct.preview,
    csv: direct.csv,
  })
  expect(await convert([input, file([])])).toEqual({ error: "error" })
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
  expect(await convert([new File([zip], "mydata.zip")])).toEqual({
    error: "error",
  })
})
it("limits bytes before reading and bounds the total record count", async () => {
  function sized(size: number, name = "history.json") {
    const fake = new File([], name)
    Object.defineProperty(fake, "size", { value: size })
    return fake
  }
  expect(await convert([sized(512 * 1024 * 1024 + 1, "history.zip")])).toEqual({
    error: "large",
  })
  expect(await convert([sized(32 * 1024 * 1024 + 1)])).toEqual({
    error: "large",
  })
  expect(await convert(Array(17).fill(sized(32 * 1024 * 1024)))).toEqual({
    error: "large",
  })
  expect(await convert([file([full]), file(Array(500000).fill(null))])).toEqual(
    { error: "large" }
  )
})
it("returns a generic worker error for unreadable data", async () => {
  const job = { postMessage: vi.fn(), onmessage: async (_event: unknown) => {} }
  vi.stubGlobal("self", job)
  try {
    await import("../convert.worker")
    await job.onmessage({ data: [new File(["secret"], "invalid.json")] })
    expect(job.postMessage).toHaveBeenCalledWith({ error: "error" })
    await job.onmessage({ data: [file([basic])] })
    expect(job.postMessage).toHaveBeenLastCalledWith(
      expect.objectContaining({ skipped: 0 })
    )
  } finally {
    vi.unstubAllGlobals()
  }
})
it("uses only the metadata of the selected playback type", async () => {
  const { csv, preview } = await read([
    file([
      {
        ...full,
        audiobook_title: "Book",
        audiobook_chapter_title: "Start",
        episode_show_name: "Other",
        artistName: "Other",
      },
      {
        ...full,
        episode_name: "=Episode",
        episode_show_name: "Show;@name",
        master_metadata_album_album_name: "Other",
      },
      {
        ...full,
        episodeName: true,
        audiobook_title: 42,
        spotify_track_uri: "spotify:track:x",
      },
      { ...basic, trackName: false, artistName: null },
    ]),
  ])
  expect(csv).not.toContain("Other")
  expect(csv).toContain(",chapter,Start,,Book,17200,")
  expect(csv).toContain(",track,,,,17200,spotify:track:x")
  expect(csv).toContain(",unknown,,,,0,")
  expect(preview[1]).toEqual([full.ts, "'=Episode", "Show;'@name", "17200"])
})
