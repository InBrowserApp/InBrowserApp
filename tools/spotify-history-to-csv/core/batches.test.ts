// @vitest-environment node
import { expect, it } from "vitest"
import { readCsvRows } from "@workspace/record-csv"
import { convert } from "./history"

it("exports one header and every play in order across CSV batches and source files", async () => {
  const plays = Array.from({ length: 2017 }, (_, i) => ({
    endTime: "2024-02-29 23:59",
    artistName: i === 999 ? "\u200b＝1+1" : "雨",
    trackName: `Part "${i}", live`,
    msPlayed: i,
  }))
  const file = (rows: typeof plays, index: number) =>
    new File([JSON.stringify(rows)], `StreamingHistory_music_${index}.json`)
  const result = await convert([
    file(plays.slice(0, 997), 0),
    file(plays.slice(997), 1),
  ])
  if ("error" in result) throw Error(result.error)
  const [header, ...rows] = readCsvRows(await result.file.text())
  // The first play after a flush is passed to the CSV writer as its header.
  expect(rows[999]?.[header!.indexOf("artist_or_show")]).toBe("'\u200b＝1+1")
  const title = header!.indexOf("title")
  expect(rows.map((row) => row[title])).toEqual(
    plays.map((play) => play.trackName)
  )
})
