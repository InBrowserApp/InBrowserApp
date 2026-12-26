import { expect, test, vi } from "vitest"
import { example } from "./example"
import type { ActivityCsvResult } from "@workspace/record-csv/activity"
import type { Key } from "./convert"
import "./worker"

async function read(xml: BlobPart) {
  const post = vi.spyOn(self, "postMessage").mockImplementation(() => {})
  const data = new File([xml], "workout.tcx")
  await self.onmessage!(new MessageEvent("message", { data }))
  const result = post.mock.calls[0]![0] as ActivityCsvResult<Key>
  post.mockRestore()
  return result
}
const wrap = (s: string) =>
  `<TrainingCenterDatabase>${s}</TrainingCenterDatabase>`
const course = (s: string) =>
  wrap(`<Courses><Course><Track>${s}</Track></Course></Courses>`)
const track = (s: string) => `<Track><Trackpoint>${s}</Trackpoint></Track>`
test("keeps full downloads and offers a separate coordinate export", async () => {
  const x = await read(example)
  if (typeof x === "string") throw Error(x)
  expect(x.preview).toHaveLength(8)
  expect(x.count).toBe(10)
  const csv = await x.basic!.file.text()
  expect(csv).not.toContain("latitude")
  expect(csv).toContain("2025-04-12T08:10:06Z,136,0,0,43.8,7.3,7,1,1\r\n")
  expect(await x.gps!.file.text()).toContain(
    "2025-04-12T08:10:09Z,139,198,91,65.7,7.3,10,1,1,48.86,2.3309"
  )
})
test("keeps offsets, running cadence, gaps and track boundaries in a multisport session", async () => {
  const a = track(
    "<Time>2026-01-01T00:00:00.12-05:00</Time><Extensions><TPX><RunCadence>85</RunCadence></TPX></Extensions>"
  )
  const b = track("<AltitudeMeters><![CDATA[-1.2e1]]></AltitudeMeters>")
  const x = await read(
    wrap(
      `<Activities><MultiSportSession><FirstSport><Activity><Lap>${a}${b}</Lap></Activity></FirstSport><NextSport><Transition>${track("")}</Transition><Activity><Lap>${track("<Cadence>0</Cadence>")}</Lap></Activity></NextSport></MultiSportSession></Activities>`
    )
  )
  if (typeof x === "string") throw Error(x)
  expect(x.gps).toBeUndefined()
  expect(await x.basic!.file.text()).toBe(
    "\uFEFFtimestamp,cadence_rpm,run_cadence_per_min,altitude_m,trackpoint_index,lap_index,track_index\r\n2026-01-01T00:00:00.12-05:00,,85,,1,1,1\r\n,,,-12,2,1,2\r\n,,,,3,2,3\r\n,0,,,4,3,4\r\n"
  )
})
test("course coordinates require complete pairs and opt-in", async () => {
  const pos = (lat: number) =>
    `<Trackpoint><Position><LatitudeDegrees>${lat}</LatitudeDegrees><LongitudeDegrees>0</LongitudeDegrees></Position></Trackpoint>`
  const x = await read(course(pos(0) + pos(-91)))
  if (typeof x === "string") throw Error(x)
  expect(x.basic).toBeUndefined()
  expect(await x.gps!.file.text()).toBe(
    "\uFEFFtrackpoint_index,track_index,latitude,longitude\r\n1,1,0,0\r\n2,1,,\r\n"
  )
})
test("ignores summaries, unrelated namespaces, nested data and invalid readings", async () => {
  expect(
    await read(
      wrap(
        "<Activities><Activity><Lap><DistanceMeters>100</DistanceMeters></Lap></Activity></Activities>"
      )
    )
  ).toBe("empty")
  expect(
    await read(
      course(
        `<Trackpoint><Time>=1+2</Time><AltitudeMeters>1e309</AltitudeMeters><DistanceMeters>3<b/>4</DistanceMeters><Cadence>-1</Cadence><Extensions><TPX xmlns="urn:other"><Watts>200</Watts></TPX>${track("<Cadence>30</Cadence>")}</Extensions></Trackpoint>`
      )
    )
  ).toBe("empty")
})
test("rejects foreign formats, truncated XML, DTDs and invalid UTF-8", async () => {
  for (const xml of [
    "<gpx/>",
    '<TrainingCenterDatabase xmlns="urn:other"/>',
    example.slice(0, -3),
    "<!DOCTYPE TrainingCenterDatabase>" + example,
    new Uint8Array([255]),
  ]) {
    expect(await read(xml)).toBe("invalid")
  }
})
test("bounds both input bytes and trackpoint count", async () => {
  expect(await read(new Uint8Array(32 * 1024 * 1024 + 1))).toBe("limit")
  expect(await read(course("<Trackpoint/>".repeat(200001)))).toBe("limit")
})
test("reads v1 folders, multisport runs and scalar heart rate", async () => {
  const sample = track("<HeartRateBpm>142</HeartRateBpm><Cadence>255</Cadence>")
  const run = `<Run><Lap>${sample}</Lap></Run>`
  const x =
    await read(`<TrainingCenterDatabase xmlns="http://www.garmin.com/xmlschemas/TrainingCenterDatabase/v1">
 <History><Running><Folder><Folder>${run}</Folder></Folder></Running>
 <MultiSport><Folder><MultiSportSession><FirstSport>${run}</FirstSport>
 <NextSport><Transition>${sample}</Transition>${run}</NextSport>
 </MultiSportSession></Folder></MultiSport></History>
 <Courses><CourseFolder><Folder><Course>${sample}</Course></Folder></CourseFolder></Courses>
 </TrainingCenterDatabase>`)
  if (typeof x === "string") throw Error(x)
  expect(x.preview.map((r) => r.lap)).toEqual([1, 2, 3, 4, undefined])
  expect(x.preview.every((r) => r.heart === 142 && r.cadence === 255)).toBe(
    true
  )
})
test("leaves out-of-range and fractional whole sensor values blank in v2", async () => {
  const point = (heart: number, cadence: number, power: number) =>
    `<Trackpoint><HeartRateBpm><Value>${heart}</Value></HeartRateBpm><Cadence>${cadence}</Cadence><Extensions><TPX><RunCadence>${cadence}</RunCadence><Watts>${power}</Watts></TPX></Extensions></Trackpoint>`
  const x = await read(
    course(point(255, 254, 65535) + point(0, 255, 65536) + point(256, 1.5, 0.5))
  )
  if (typeof x === "string") throw Error(x)
  expect(
    x.preview.map((r) => [r.heart, r.cadence, r.runCadence, r.power])
  ).toEqual([
    [255, 254, 254, 65535],
    Array(4).fill(undefined),
    Array(4).fill(undefined),
  ])
})
