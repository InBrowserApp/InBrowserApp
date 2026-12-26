import { expect, it, vi } from "vitest"
import { strToU8, strFromU8, zipSync, unzipSync } from "fflate"
import { write, utils } from "xlsx"

it("previews the current grouping and handles file, group and output limits", async () => {
  const postMessage = vi.fn()
  const job = {
    postMessage,
    onmessage: undefined as unknown as (event: {
      data: unknown
    }) => Promise<void>,
  }
  vi.stubGlobal("self", job)
  try {
    await import("./worker")
    const send = async (data: unknown) => {
      await job.onmessage({ data })
      return postMessage.mock.lastCall![0]
    }
    expect(await send({ file: { size: 31 * 1024 * 1024 } })).toEqual({
      error: "resource",
    })
    const book = utils.book_new()
    utils.book_append_sheet(
      book,
      utils.aoa_to_sheet([["City"], ["Rome"], ["Paris"], ["Rome"]]),
      "Places"
    )
    utils.book_append_sheet(
      book,
      utils.aoa_to_sheet([
        ["ID"],
        ...Array.from({ length: 501 }, (_, i) => [i]),
      ]),
      "IDs"
    )
    const wide = utils.aoa_to_sheet([
      ["Team"],
      ...Array.from({ length: 125 }, () => ["A"]),
    ])
    wide.B1 = { t: "s", v: "Other" }
    wide["!ref"] = "A1:B126"
    utils.book_append_sheet(book, wide, "Wide")
    // Move the last column without allocating a rectangular two-million-cell fixture.
    const parts = unzipSync(
      new Uint8Array(write(book, { type: "array", bookType: "xlsx" }))
    )
    const path = "xl/worksheets/sheet3.xml"
    parts[path] = strToU8(strFromU8(parts[path]!).replace('r="B1"', 'r="XFD1"'))
    const bytes = zipSync(parts)
    const opened = await send({ file: new File([bytes], "test.xlsx") })
    expect(opened.sheets.map((s: { name: string }) => s.name)).toEqual([
      "Places",
      "IDs",
      "Wide",
    ])
    const req = { sheet: 0, column: 0, download: false }
    expect((await send(req)).groups[0]).toEqual({
      value: "Rome",
      count: 2,
      filename: "001-Rome.xlsx",
    })
    expect((await send({ ...req, download: true })).blob.type).toBe(
      "application/zip"
    )
    expect(await send({ ...req, sheet: 1 })).toEqual({ error: "many" })
    expect(await send({ ...req, sheet: 2, download: true })).toEqual({
      error: "limit",
    })
  } finally {
    vi.unstubAllGlobals()
  }
})
