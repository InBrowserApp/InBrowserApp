import { expect, it } from "vitest"
import { utils, write } from "xlsx"
import { readTables } from "./read-tables"

const encoded = (text: string) => new TextEncoder().encode(text)

it("reads headers, quoted delimiters, blank rows and Excel separator directives", async () => {
  expect(
    await readTables(
      encoded('sep=;\r\n\r\nlat;lon;Name\r\n35,5;140;"Garden; east"\r\n'),
      "points.CSV"
    )
  ).toEqual([
    {
      name: "points.CSV",
      headers: ["lat", "lon", "Name"],
      rows: [["35,5", "140", "Garden; east"]],
    },
  ])
  expect(
    (
      await readTables(
        encoded('lat,lon,name\n1,2,"New York, US"\n'),
        "points.csv"
      )
    )[0]?.rows
  ).toEqual([["1", "2", "New York, US"]])
  expect((await readTables(encoded(""), "empty.csv"))[0]?.headers).toEqual([])
  await expect(
    readTables(encoded('1,2,"broken'), "broken.csv")
  ).rejects.toThrow("Invalid CSV")
  await expect(
    readTables(encoded("lat,lon\n1,2\0"), "broken.csv")
  ).rejects.toThrow("Invalid CSV")
})

it("accepts UTF-16 exports and rejects badly encoded UTF-8", async () => {
  const text = "纬度,经度\n3,4"
  const le = [255, 254]
  const be = [254, 255]
  for (const char of text) {
    const value = char.charCodeAt(0)
    le.push(value & 255, value >> 8)
    be.push(value >> 8, value & 255)
  }
  for (const bytes of [le, be]) {
    expect(
      (await readTables(Uint8Array.from(bytes), "coords.csv"))[0]?.headers
    ).toEqual(["纬度", "经度"])
  }
  await expect(
    readTables(Uint8Array.of(255, 255), "broken.csv")
  ).rejects.toThrow(TypeError)
})

it.each(["xlsx", "biff8", "biff2"] as const)(
  "reads Excel workbook type %s",
  async (kind) => {
    const book = utils.book_new()
    const sheet = utils.sheet_add_aoa(
      utils.aoa_to_sheet([]),
      [
        ["Latitude", "Longitude", "Live", "Recorded", "Error"],
        [52, 1.8, false, new Date(2026, 0, 1)],
      ],
      { origin: "C3", cellDates: true }
    )
    sheet.G4 = { t: "e", v: 7 }
    sheet.C5 = { t: "s", v: " " }
    if (kind === "xlsx") sheet.C6 = { t: "z", z: "0.00" }
    sheet["!ref"] = "C3:G6"
    utils.book_append_sheet(book, sheet, "Locations")
    utils.book_append_sheet(book, utils.aoa_to_sheet([]), "Empty")
    const bytes = new Uint8Array(
      write(book, { type: "array", bookType: kind }) as ArrayBuffer
    )
    const [locations, empty] = await readTables(
      bytes,
      kind === "xlsx" ? "points.xlsx" : "points.xls"
    )
    const offset = kind === "biff2" ? 2 : 0
    expect(locations?.headers.slice(offset)).toEqual([
      "Latitude",
      "Longitude",
      "Live",
      "Recorded",
      "Error",
    ])
    expect(locations?.rows).toHaveLength(1)
    const row = locations?.rows[0]?.slice(offset)
    expect(row?.slice(0, 3)).toEqual([52, 1.8, false])
    expect(row?.[4]).toBe("#DIV/0!")
    if (kind === "xlsx") expect(row?.[3]).toBe("2026-01-01T00:00:00.000Z")
    if (kind !== "biff2") expect(empty?.rows).toEqual([])
  }
)

it("rejects mislabeled and unsupported files", async () => {
  await expect(
    readTables(encoded("latitude,longitude\n1,2"), "fake.xlsx")
  ).rejects.toThrow("Invalid Excel file")
  await expect(readTables(encoded("abc"), "malformed.xls")).rejects.toThrow(
    "Invalid Excel file"
  )
  await expect(
    readTables(encoded("latitude,longitude"), "file.txt")
  ).rejects.toThrow("Invalid Excel file")
})
