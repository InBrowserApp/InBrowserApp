// @vitest-environment node
import { createZip } from "@workspace/archive/write-zip"
import { expect, test } from "vitest"
import { kmlMime, makeKmz, openKmz, supportItems, validateKml } from "./convert"

const source = new File(
  [
    '<?xml version="1.0"?><kml xmlns="http://www.opengis.net/kml/2.2"><Document><description>Café 港</description></Document></kml>',
  ],
  "harbor.kml",
  { type: kmlMime }
)
const signal = new AbortController().signal

function folderFile(file: File, path: string) {
  return Object.defineProperty(file, "webkitRelativePath", { value: path })
}

test("packs KML verbatim and keeps supporting paths relative to the chosen folder", async () => {
  const originalInFolder = folderFile(
    new File([source], source.name),
    `harbor/${source.name}`
  )
  const icon = folderFile(
    new File([new Uint8Array([1, 2, 3])], "pin.png"),
    "harbor/icons/pin.png"
  )
  const linked = folderFile(
    new File(["<kml><Document/></kml>"], "doc.kml"),
    "harbor/doc.kml"
  )
  const supporting = supportItems(source, [originalInFolder, icon, linked])
  expect(supporting.map(({ path }) => path)).toEqual([
    "icons/pin.png",
    "doc.kml",
  ])
  const blob = await makeKmz(source, supporting, signal)
  const { archive, main, documents } = await openKmz(
    new File([blob], "harbor.kmz")
  )
  try {
    expect(main).toBe("harbor.kml")
    expect(documents).toEqual(["harbor.kml", "doc.kml"])
    expect(await (await archive.readEntry(main)).arrayBuffer()).toEqual(
      await source.arrayBuffer()
    )
    expect(
      new Uint8Array(
        await (await archive.readEntry("icons/pin.png")).arrayBuffer()
      )
    ).toEqual(new Uint8Array([1, 2, 3]))
    expect(await (await archive.readEntry("doc.kml")).text()).toBe(
      await linked.text()
    )
  } finally {
    await archive.dispose()
  }
})

test("selects the first KML in archive order and rejects an archive with no KML", async () => {
  const withDocuments = await createZip(
    [
      { path: "main.kml", file: source },
      { path: "a/other.kml", file: source },
      { path: "doc.kml", file: source },
    ],
    0,
    signal,
    () => {}
  )
  const { archive, main, documents } = await openKmz(
    new File([withDocuments], "multi.kmz")
  )
  try {
    expect(main).toBe("main.kml")
    expect(documents).toEqual(["main.kml", "a/other.kml", "doc.kml"])
  } finally {
    await archive.dispose()
  }
  const assetsOnly = await createZip(
    [{ path: "readme.txt", file: new File(["text"], "readme.txt") }],
    0,
    signal,
    () => {}
  )
  await expect(openKmz(new File([assetsOnly], "empty.kmz"))).rejects.toThrow(
    "Missing KML document"
  )
})

test("validates prefixed or UTF-16 KML while rejecting other XML", async () => {
  const utf16 = new Blob([
    Buffer.from(
      '\uFEFF<g:kml xmlns:g="http://www.opengis.net/kml/2.2"><g:Document/></g:kml>',
      "utf16le"
    ),
  ])
  await expect(validateKml(utf16)).resolves.toBeUndefined()
  await expect(validateKml(new Blob(["<svg/> "]))).rejects.toThrow(
    "Missing KML root"
  )
  await expect(
    validateKml(new Blob(["<kml><Document></kml>"]))
  ).rejects.toThrow(/unexpected close tag/i)
})
