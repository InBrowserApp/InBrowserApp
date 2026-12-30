// @vitest-environment node
import { expect, it } from "vitest"
import { readCsvRows } from "@workspace/record-csv"
import { convert } from "./posts"
const file = (body: string, name = "tweets.js") => new File([body], name)
const archive = (items: unknown[]) =>
  file("window.YTD.tweets.part0 = " + JSON.stringify(items))
it("joins parts in input order, preserves IDs and safely encodes cells", async () => {
  const id = "1888888888888888888"
  const tweet = {
    id_str: id,
    id: 42,
    created_at: "Tue Jan 02 00:15:01 +0100 2024",
    full_text: '☕, "test"\n一行',
    lang: "ja",
    favorite_count: "2",
    retweet_count: 0,
    in_reply_to_status_id_str: "123",
    in_reply_to_screen_name: "sam",
    entities: {
      hashtags: [null, { text: "abc" }, { text: "def" }],
      urls: [{ expanded_url: "https://example.org" }],
    },
  }
  const second = {
    id: "9",
    full_text: "=2+2;@hi",
    created_at: "bad",
    in_reply_to_status_id: 10,
  }
  const result = await convert([
    archive([{ tweet }, null, { tweet: { id: 5 } }]),
    file(
      "\uFEFF window.YTD.tweet.part1=" +
        JSON.stringify([{ tweet: second }]) +
        ";\n",
      "tweets-part1.js"
    ),
  ])
  if (!("file" in result)) throw Error()
  expect(result.skipped).toBe(2)
  expect(result.total).toBe(2)
  const rows = readCsvRows(await result.file.text(), [","])
  expect(rows[1]).toEqual([
    "2024-01-01T23:15:01.000Z",
    tweet.full_text,
    "2",
    "0",
    id,
    "https://x.com/i/web/status/" + id,
    "ja",
    "123",
    "sam",
    "abc; def",
    "https://example.org",
    tweet.created_at,
  ])
  expect(rows[2]).toEqual([
    "",
    "'=2+2;'@hi",
    "",
    "",
    "9",
    "https://x.com/i/web/status/9",
    "",
    "10",
    "",
    "",
    "",
    "bad",
  ])
})
it("never evaluates scripts or accepts other archive assignments", async () => {
  for (const files of [
    [],
    [file("[]", "likes.js")],
    [file("window.YTD.like.part0=[]")],
    [file("window.YTD.tweets.part0 = {}")],
  ]) {
    expect(await convert(files)).toEqual({ error: "error" })
  }
  await expect(
    convert([file("window.YTD.tweets.part0 = []; run()")])
  ).rejects.toThrow(SyntaxError)
  expect(
    await convert([
      archive([{ tweet: { id: 1e18, full_text: "lost digits" } }]),
    ])
  ).toEqual({ error: "empty", skipped: 1 })
})
it("supports older filenames, retains duplicate rows and leaves invalid dates blank", async () => {
  const item = {
    tweet: {
      id: 123,
      full_text: "x",
      created_at: "Mon Foo 01 09:00:00 +0000 2024",
      favorite_count: -1,
    },
  }
  const result = await convert([
    file(
      "window.YTD.tweet.part0 = " + JSON.stringify([item, item]),
      "tweet.js"
    ),
  ])
  expect(result).toMatchObject({
    total: 2,
    preview: [
      ["", "x", "", ""],
      ["", "x", "", ""],
    ],
  })
})
it("bounds file size, nesting, output and combined record count", async () => {
  const huge = file("")
  Object.defineProperty(huge, "size", { value: 128 * 1024 * 1024 + 1 })
  const deep = file("window.YTD.tweets.part0=" + "[".repeat(129))
  for (const files of [
    [huge],
    [deep],
    [archive(Array(100000).fill(null)), archive([null])],
    [archive([{ tweet: { id: "1", full_text: "X".repeat(1024 * 1024) } }])],
  ])
    expect(await convert(files)).toEqual({ error: "large" })
})

it("reads flat legacy posts and rejects impossible dates without losing the original", async () => {
  const dates = [
    "Wed Mar 01 24:00:00 +0000 2023",
    "Wed Feb 29 12:00:00 +0000 2023",
    "Thu Feb 29 12:00:00 +2500 2024",
    "Thu Feb 29 23:15:00 -0130 2024",
  ]
  const result = await convert([
    archive(
      dates.map((created_at, i) => ({
        created_at,
        id_str: String(i + 1),
        full_text: "flat",
      }))
    ),
  ])
  if (!("file" in result)) throw Error()
  const rows = readCsvRows(await result.file.text(), [","]).slice(1)
  expect(rows.map((r) => r[0])).toEqual([
    "",
    "",
    "",
    "2024-03-01T00:45:00.000Z",
  ])
  expect(rows.map((r) => r.at(-1))).toEqual(dates)
})
it("limits encoded CSV size and includes every row across batch boundaries", async () => {
  const post = { id: 1, full_text: "☕" }
  const batch = archive(Array(500).fill(post))
  const result = await convert([batch])
  if (!("file" in result)) throw Error()
  expect(result.preview).toHaveLength(10)
  expect(readCsvRows(await result.file.text(), [","])).toHaveLength(501)
  expect(await convert([batch], result.file.size - 1)).toEqual({
    error: "large",
  })
  expect(await convert([batch, archive([post])], result.file.size)).toEqual({
    error: "large",
  })
})
