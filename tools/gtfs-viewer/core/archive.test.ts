// @vitest-environment node
import { BlobWriter, TextReader, ZipWriter } from "@zip.js/zip.js"
import { expect, test } from "vitest"
import { openArchive } from "./archive"
import { sample } from "../sample"

async function makeArchive(entries: [string, string][]) {
  const writer = new ZipWriter(new BlobWriter(), { useWebWorkers: false })
  await writer.add("export/", undefined, { directory: true })
  for (const [name, text] of entries)
    await writer.add(name, new TextReader(text))
  return writer.close()
}

test("opens a wrapped GTFS ZIP and only reads tables from its feed directory", async () => {
  const file = await makeArchive([
    ["routes.txt", "route_id\nstray"],
    ["README.txt", "Notes"],
    ...Object.entries(sample).map(([name, text]): [string, string] => [
      `export/${name}`,
      text,
    ]),
  ])
  const result = await openArchive(file)
  expect(result).toHaveProperty("feed.routes.0.id", "R1")
})

test("finds required files missing from a ZIP and rejects corrupt archives", async () => {
  const file = await makeArchive([["readme.txt", "No GTFS files"]])
  const result = await openArchive(file)
  expect(result).toEqual({
    error: "missingFiles",
    files: ["routes.txt", "stops.txt", "trips.txt", "stop_times.txt"],
  })
  await expect(openArchive(new Blob(["Not a zip"]))).rejects.toThrow(
    "File format is not recognized"
  )
})

test("prefers a complete root feed over another fully populated directory", async () => {
  const entries = Object.entries(sample)
  const file = await makeArchive([
    ...entries.map(([name, text]): [string, string] => [
      `export/${name}`,
      text,
    ]),
    ...entries.map(([name, text]): [string, string] => [
      name,
      name === "routes.txt" ? "route_id\nroot" : text,
    ]),
  ])
  expect(await openArchive(file)).toHaveProperty("feed.routes.0.id", "root")
})
