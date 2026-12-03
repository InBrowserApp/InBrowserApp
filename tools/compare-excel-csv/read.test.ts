import { expect, it } from "vitest"
import { utils, write } from "xlsx"
import { readSheets } from "./read"

it("keeps worksheet positions, formatted SKUs, and Unicode CSV text", async () => {
  const book = utils.book_new()
  const sheet = utils.sheet_add_aoa(
    utils.aoa_to_sheet([]),
    [
      ["SKU", "Name"],
      ["", ""],
      [12, "Café"],
    ],
    { origin: "B4" }
  )
  sheet.B6!.z = "0000"
  utils.book_append_sheet(book, sheet, "Inventory")
  utils.book_append_sheet(book, utils.aoa_to_sheet([["ID"], [1]]), "Other")
  const data: ArrayBuffer = write(book, { type: "array", bookType: "xlsx" })
  const [inventory, other] = await readSheets(
    new File([data], "inventory.xlsx")
  )
  expect(inventory?.rows).toEqual([
    { number: 6, cells: [undefined, "0012", "Café"] },
  ])
  expect(other?.name).toBe("Other")
  const csv = new File(
    ['\uFEFFsep=;\r\nSKU;Name\r\n0012;"Café, crème"'],
    "new.csv"
  )
  expect((await readSheets(csv))[0]?.rows).toEqual([
    { number: 2, cells: ["0012", "Café, crème"] },
  ])
})

it("reads legacy Excel and rejects a file renamed to Excel and broken CSV", async () => {
  const book = utils.book_new(utils.aoa_to_sheet([["ID"], ["Ä-1"]]), "Products")
  const data: ArrayBuffer = write(book, { type: "array", bookType: "biff8" })
  expect(
    (await readSheets(new File([data], "legacy.xls")))[0]?.rows[0]?.cells
  ).toEqual(["Ä-1"])
  await expect(
    readSheets(new File(["not a workbook"], "fake.xlsx"))
  ).rejects.toThrow("Invalid workbook")
  await expect(
    readSheets(new File(['SKU,Product\n1,"open'], "broken.csv"))
  ).rejects.toThrow("invalid")
})
