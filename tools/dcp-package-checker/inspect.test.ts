// @vitest-environment jsdom
import { expect, it } from "vitest"
import { inspectPackage, readCpl } from "./inspect"

const cplNs = "http://www.smpte-ra.org/schemas/429-7/2006/CPL"
const sound =
  "<MainSound><Id>urn:uuid:SOUND</Id><EditRate>24 1</EditRate><Duration>48</Duration><Language>fr-FR</Language></MainSound>"
const picture =
  "<MainPicture><Id>urn:uuid:PICTURE</Id><EditRate>24000 1001</EditRate><IntrinsicDuration>72</IntrinsicDuration><EntryPoint>24</EntryPoint></MainPicture>"
const markers =
  "<MainMarkers><Id>marker-id</Id><EditRate>24 1</EditRate><Duration>48</Duration></MainMarkers>"
const fill = (assets: string) => `<Reel><AssetList>${assets}</AssetList></Reel>`
const cpl = (
  assets = picture + sound + markers,
  title = "<ContentTitleText>Field Notes</ContentTitleText>",
  more = ""
) =>
  `<CompositionPlaylist xmlns="${cplNs}"><Id>urn:uuid:CPL</Id>${title}<ReelList>${fill(assets)}${more}</ReelList></CompositionPlaylist>`
const chunk = (path: string, length?: number, offset?: number) =>
  `<Chunk><Path>${path}</Path>${length !== undefined ? `<Length>${length}</Length>` : ""}${offset !== undefined ? `<Offset>${offset}</Offset>` : ""}</Chunk>`
const asset = (id: string, pieces: string, packing = "") =>
  `<Asset><Id>urn:uuid:${id}</Id>${packing}<ChunkList>${pieces}</ChunkList></Asset>`
const map = (assets: string) =>
  `<AssetMap><AssetList>${assets}</AssetList></AssetMap>`
const entry = (id: string, size: number, type = "application/mxf") =>
  `<Asset><Id>urn:uuid:${id}</Id><Size>${size}</Size><Type>${type}</Type></Asset>`
const pkl = (entries: string) =>
  `<PackingList><AssetList>${entries}</AssetList></PackingList>`
const content = (path: string, text: string) =>
  Object.defineProperty(
    new File([text], path.split("/").at(-1)!),
    "webkitRelativePath",
    { value: `Delivery/${path}` }
  )

it("checks manifest references by ID and opens an extensionless CPL with a PKL type", async () => {
  const playlist = cpl()
  const files = [
    content(
      "ASSETMAP.xml",
      map(
        asset("PKL", chunk("manifest"), "<PackingList>true</PackingList>") +
          asset("CPL", chunk("composition")) +
          asset("SOUND", chunk("./reel/audio%20mix.mxf")) +
          asset("PICTURE", chunk("video.mxf"))
      )
    ),
    content(
      "manifest",
      pkl(
        entry("cpl", playlist.length, "text/xml") +
          entry("sound", 4) +
          entry("picture", 3)
      )
    ),
    content("composition", playlist),
    content("reel/audio mix.mxf", "abcd"),
    content("video.mxf", "abc"),
  ]
  const report = await inspectPackage(files)
  expect(report.findings).toEqual([])
  expect(report.checked).toBe(4)
  expect(report.compositions[0]).toMatchObject({
    title: "Field Notes",
    runtime: 2.002,
    reels: 1,
    standard: "SMPTE",
    languages: ["fr-FR"],
  })
})

it("reports missing paths, corrupted sizes, unmapped assets, and malformed XML", async () => {
  const report = await inspectPackage([
    content(
      "ASSETMAP",
      map(
        asset("PKL", chunk("broken.xml"), "<PackingList>1</PackingList>") +
          asset("CPL", chunk("CPL_a.xml")) +
          asset("SOUND", chunk("missing.mxf")) +
          asset("PICTURE", chunk("video.mxf", 50)) +
          asset("OMITTED", chunk("../outside.mxf"))
      )
    ),
    content("broken.xml", "wrong"),
    content(
      "CPL_a.xml",
      cpl(
        picture +
          sound +
          "<AuxData><Id>urn:uuid:OV-NEEDED</Id><EditRate>24 1</EditRate></AuxData>"
      )
    ),
    content("video.mxf", "short"),
    content("CPL_b.xml", "<x/>"),
  ])
  expect(report.findings).toEqual(
    expect.arrayContaining([
      { code: "noPackingList" },
      { code: "manifestUnreadable", reference: "broken.xml" },
      { code: "manifestUnreadable", reference: "CPL_b.xml" },
      { code: "fileMissing", reference: "missing.mxf" },
      { code: "sizeMismatch", reference: "video.mxf" },
      { code: "assetUnmapped", reference: "urn:uuid:omitted" },
      { code: "assetUnmapped", reference: "urn:uuid:ov-needed" },
    ])
  )
})

it("checks multi-part byte totals and each chunk path", async () => {
  const report = await inspectPackage([
    content(
      "ASSETMAP",
      map(
        asset("PKL", chunk("pkl.xml"), "<PackingList>true</PackingList>") +
          asset("PICTURE", chunk("one.mxf", 3) + chunk("two.mxf", 3, 2)) +
          asset("SOUND", chunk("100%.mxf") + chunk(""))
      )
    ),
    content(
      "pkl.xml",
      pkl(entry("picture", 20) + entry("sound", 5) + entry("unmapped", 7))
    ),
    content("one.mxf", "abc"),
    content("two.mxf", "12345"),
    content("100%.mxf", "hello"),
  ])
  expect(report.findings).toEqual([
    { code: "assetUnmapped", reference: "urn:uuid:sound" },
    { code: "assetUnmapped", reference: "urn:uuid:unmapped" },
    { code: "sizeMismatch", reference: "urn:uuid:picture" },
    { code: "noPlaylist" },
  ])
})

it("adds playable runtimes across reels without counting auxiliary data", async () => {
  const audioOnly = sound.replace("<Language>fr-FR</Language>", "")
  const meta =
    "<CompositionMetadataAsset><Id>in-line</Id><EditRate>24 1</EditRate><MCASubDescriptors><Descriptor><RFC5646SpokenLanguage>de</RFC5646SpokenLanguage></Descriptor></MCASubDescriptors></CompositionMetadataAsset>"
  const reel2 = fill(audioOnly + meta)
  const result = await readCpl(
    content(
      "cpl.xml",
      cpl(
        picture + sound,
        "<AnnotationText>Fallback title</AnnotationText>",
        reel2
      )
    )
  )
  expect(result).toMatchObject({
    title: "Fallback title",
    runtime: 4.002,
    reels: 2,
    languages: ["fr-FR", "de"],
  })
  const interop = cpl(sound, "").replace(
    cplNs,
    "http://www.digicine.com/PROTO-ASDCP-CPL-20040511#"
  )
  expect(await readCpl(content("alt.xml", interop))).toMatchObject({
    title: "",
    standard: "Interop",
    runtime: 2,
  })
  expect((await readCpl(content("none.xml", cpl("")))).runtime).toBeUndefined()
  expect(
    (
      await readCpl(
        content("invalid.xml", cpl(picture.replace("24000 1001", "0 0")))
      )
    ).runtime
  ).toBeUndefined()
  expect(
    (
      await readCpl(
        content("invalid.xml", cpl(picture.replace("24000 1001", "incorrect")))
      )
    ).runtime
  ).toBeUndefined()
  expect(
    (
      await readCpl(
        content(
          "unknown.xml",
          cpl(picture.replace("<IntrinsicDuration>72</IntrinsicDuration>", ""))
        )
      )
    ).runtime
  ).toBeUndefined()
})

it("rejects files with missing, wrong or malformed root manifests", async () => {
  await expect(inspectPackage([])).rejects.toMatchObject({
    code: "assetMapError",
  })
  await expect(
    inspectPackage([content("ASSETMAP", "<AssetMap")])
  ).rejects.toMatchObject({ code: "assetMapError" })
  await expect(
    readCpl(content("CPL.xml", "<PackingList/>"))
  ).rejects.toMatchObject({ code: "cplError" })
})
