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
    [
      archive([
        { tweet: { id: "1", full_text: "X".repeat(32 * 1024 * 1024) } },
      ]),
    ],
  ])
    expect(await convert(files)).toEqual({ error: "large" })
})
