// @vitest-environment node
import { expect, it } from "vitest"
import { createZip } from "@workspace/archive/write-zip"
import { readCsvRows } from "@workspace/record-csv"
import { convert } from "./messages"
const msg = {
  type: "message",
  user: "U01",
  ts: "1704067200.000100",
  text: "Hello!",
}
const file = (data: unknown, name = "2024-01-01.json") =>
  new File([JSON.stringify(data)], name)
const run = (...files: File[]) => convert({ files })
async function zip(paths: string[]) {
  const blob = await createZip(
    paths.map((path) => ({
      path,
      file: path.endsWith("users.json")
        ? file([{ id: "U01", profile: { display_name: "Mia" } }])
        : path.includes("ignore")
          ? new File(["bad"], "file")
          : file([
              msg,
              {
                ...msg,
                subtype: "file_share",
                ts: "1704067230.123999",
                thread_ts: msg.ts,
                files: [{ name: "é.png" }, { title: "a.pdf" }, null],
              },
            ]),
    })),
    0,
    new AbortController().signal,
    () => {}
  )
  return new File([blob], "data.zip")
}
it(
  "limits input, expansion, message count and repeated columns",
  { timeout: 30000 },
  async () => {
    const sized = (mib: number) =>
      ({ name: "data.json", size: mib * 1024 * 1024 }) as File
    for (const files of [
      [sized(513)],
      [sized(17)],
      Array(9).fill(sized(16)),
      [file(Array(250001).fill(null))],
      [new File(["[".repeat(129) + "]".repeat(129)], "deep.json")],
      [new File(["[" + "{},".repeat(500000) + "0]"], "wide.json")],
      [new File(["[" + "0,".repeat(1000001) + "0]"], "dense.json")],
      // Exceed the byte limit in the final partial batch or in a full batch.
      ...[537, 540].map((count) => [
        file([{ id: "U01", name: '字"'.repeat(50000) }], "users.json"),
        file(Array(count).fill(msg)),
      ]),
    ])
      expect(await run(...files)).toEqual({ error: "large" })
  }
)

it("emits a complete final batch exactly once", async () => {
  const r = await run(file(Array(500).fill(msg)))
  if ("error" in r) throw Error()
  expect(readCsvRows(await r.file.text())).toHaveLength(501)
})
it("resolves members before posts, keeps thread precision and ignores unrelated ZIP data", async () => {
  const a = "export/general/2024-01-01.json"
  const r = await run(
    await zip([
      a,
      "ignore.json",
      "__MACOSX/ignore/2024-01-01.json",
      "D012/2024-01-02.json",
      "export/org_users.json",
    ])
  )
  if ("error" in r) throw Error(r.error)
  expect(r.total).toBe(4)
  expect(readCsvRows(await r.file.text())[2]).toEqual([
    "2024-01-01T00:00:30.123Z",
    "general",
    "Mia",
    "Hello!",
    "U01",
    "1704067230.123999",
    msg.ts,
    "é.png\na.pdf",
    "file_share",
    a,
  ])
  expect(r.preview[2]?.[1]).toBe("D012")
})
it("guards formula prefixes and counts metadata and invalid records", async () => {
  const r = await run(
    file([
      { ...msg, channel: "C01", text: '=1;@test, "Hi"\n☕' },
      {
        type: "message",
        subtype: "bot_message",
        bot_id: "B02",
        username: "bot",
        ts: "1",
      },
      { ...msg, user_profile: { display_name: "Lee" } },
      { ...msg, user_profile: { real_name: "Sam" } },
      ...["message_deleted", "message_changed", "channel_join"].map(
        (subtype) => ({ ...msg, subtype })
      ),
      { ...msg, hidden: true },
      { ...msg, ts: "bad" },
      null,
    ])
  )
  if ("error" in r) throw Error()
  expect(r.skipped).toBe(6)
  expect(r.preview.map((row) => row[2])).toEqual(["U01", "bot", "Lee", "Sam"])
  expect(readCsvRows(await r.file.text())[1]?.slice(1, 4)).toEqual([
    "C01",
    "U01",
    "'=1;'@test, \"Hi\"\n☕",
  ])
})
it("checks input structure and handles missing profile names", async () => {
  expect(
    await run(
      file(
        [
          null,
          {},
          { id: "U01" },
          { id: "U02", real_name: "Mo" },
          { id: "U03", profile: { real_name: "Xi" } },
        ],
        "users.json"
      ),
      file([msg])
    )
  ).toMatchObject({ total: 1, skipped: 0 })
  expect(await run(file([null, {}]))).toEqual({ error: "empty", skipped: 2 })
  for (const files of [
    [],
    [file(null)],
    [file([], "test.txt")],
    [file([], "data.zip"), file([])],
    [await zip(["2024-01-01.json", " 2024-01-01.json"])],
  ])
    expect(await run(...files)).toEqual({ error: "error" })
})

it("uses bot profile names and legacy file metadata without duplicating modern files", async () => {
  const r = await run(
    file([
      {
        type: "message",
        ts: "1",
        subtype: "bot_message",
        bot_id: "B123",
        bot_profile: { name: "Deploy" },
      },
      { ...msg, subtype: "file_share", file: { name: "report.csv" } },
      { ...msg, subtype: "file_share", files: [], file: { title: "旧版" } },
      {
        ...msg,
        subtype: "file_share",
        files: [{ name: "new.png" }],
        file: { name: "old.png" },
      },
    ])
  )
  if ("error" in r) throw Error(r.error)
  const rows = readCsvRows(await r.file.text()).slice(1)
  expect(rows[0]?.slice(2, 5)).toEqual(["Deploy", "", "B123"])
  expect(rows.map((row) => row[7])).toEqual([
    "",
    "report.csv",
    "旧版",
    "new.png",
  ])
})
