import { expect, test } from "vitest"
import { parseGuestList } from "./guest-list"

test("preserves punctuation and duplicate names in plain pasted text", () => {
  expect(
    parseGuestList("  García, María\n\nGarcía, María\r\nMei Li  ")
  ).toEqual(["García, María", "García, María", "Mei Li"])
})

test("reads a copied spreadsheet column and a CSV with email before the name", () => {
  expect(parseGuestList("Notes\tName\nVIP\tCastro, Amanda")).toEqual([
    "Castro, Amanda",
  ])
  expect(
    parseGuestList(
      '\uFEFFEmail;Full Name\nname@example.org;"Martín, Ana"',
      true
    )
  ).toEqual(["Martín, Ana"])
  expect(parseGuestList("   ")).toEqual([])
  expect(parseGuestList("Maya\nSam", true)).toEqual(["Maya", "Sam"])
})

test.each(["Naam", "ชื่อเต็ม", "ชื่อ-นามสกุล", "שם", "Nama", "Họ tên", "姓名"])(
  "recognizes the localized full-name heading %s after Email",
  (heading) => {
    expect(
      parseGuestList(`Email,${heading}\nperson@example.org,Real Guest`, true)
    ).toEqual(["Real Guest"])
  }
)

test.each([
  ["이름,성", "하나,김", "하나 김"],
  ["Ad,Soyad", "Deniz,Demir", "Deniz Demir"],
  ["Last Name,First Name", "Tan,Jo", "Tan Jo"],
  ["Prénom,Nom de famille", "Claire,", "Claire"],
])("combines the documented split headings %s", (heading, row, expected) => {
  expect(
    parseGuestList(`Email,${heading}\nperson@example.org,${row}`, true)
  ).toEqual([expected])
})
