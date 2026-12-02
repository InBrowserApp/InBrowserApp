import { BlobWriter, TextReader, ZipWriter } from "@zip.js/zip.js"
import { describe, expect, it } from "vitest"
import { extractOfficeMedia } from "./media"

async function officePackage(
  name: string,
  main: string,
  kind: string,
  entries: Record<string, string> = {},
  extraTypes = ""
) {
  const writer = new ZipWriter(new BlobWriter(), { useWebWorkers: false })
  await writer.add(
    "[Content_Types].xml",
    new TextReader(`
    <Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
      <Override PartName="/${main}" ContentType="application/vnd.openxmlformats-officedocument.${kind}.main+xml"/>
      <Default Extension="png" ContentType="image/png"/>
      ${extraTypes}
    </Types>
  `)
  )
  await writer.add(main, new TextReader("<document/>"))
  for (const [path, content] of Object.entries(entries))
    await writer.add(path, new TextReader(content))
  return new File([await writer.close()], name)
}

describe("extractOfficeMedia", () => {
  it.each([
    ["DOCX", "word", "document.xml", "wordprocessingml.document"],
    ["PPTX", "ppt", "presentation.xml", "presentationml.presentation"],
    ["XLSX", "xl", "workbook.xml", "spreadsheetml.sheet"],
  ])(
    "returns original media from %s files in numeric filename order",
    async (extension, directory, main, kind) => {
      const sample = await officePackage(
        `sample.${extension}`,
        `${directory}/${main}`,
        kind,
        {
          [`${directory}/media/image10.png`]: "photo 10",
          [`${directory}/media/image2.png`]: "photo 2",
          [`${directory}/assets/unrelated.png`]: "skip unrelated parts",
          [`${directory}/embeddings/another.xlsx`]:
            "skip embedded Office objects",
          [`${directory}/media/readme.xml`]: "skip non-media",
          "docProps/thumbnail.jpeg": "skip file preview",
        }
      )
      const media = await extractOfficeMedia(sample)
      expect(
        media.map(({ kind, file }) => [kind, file.name, file.type])
      ).toEqual([
        ["image", "image2.png", "image/png"],
        ["image", "image10.png", "image/png"],
      ])
      expect(await media[0]?.file.text()).toBe("photo 2")
      expect(await media[1]?.file.text()).toBe("photo 10")
    }
  )

  it("recognizes embedded audio and video and uses part-specific content types", async () => {
    const sample = await officePackage(
      "sample.pptx",
      "ppt/presentation.xml",
      "presentationml.presentation",
      {
        "ppt/media/clip.mp4": "video",
        "ppt/media/sound.mp3": "audio",
        "ppt/media/matching.bin": "declared audio",
      },
      '<Override PartName="/ppt/media/matching.bin" ContentType="audio/mpeg"/>'
    )
    const files = await extractOfficeMedia(sample)
    expect(files.map(({ kind, file }) => [kind, file.name, file.type])).toEqual(
      [
        ["video", "clip.mp4", "video/mp4"],
        ["audio", "matching.bin", "audio/mpeg"],
        ["audio", "sound.mp3", "audio/mpeg"],
      ]
    )
    expect(await Promise.all(files.map(({ file }) => file.text()))).toEqual([
      "video",
      "declared audio",
      "audio",
    ])
  })

  it("accepts a package with no embedded media and rejects a mislabeled file", async () => {
    const sample = await officePackage(
      "sample.docx",
      "word/document.xml",
      "wordprocessingml.document",
      {
        "word/_rels/document.xml.rels":
          '<Relationships><Relationship TargetMode="External" Target="https://example.com/photo.png"/></Relationships>',
      }
    )
    expect(await extractOfficeMedia(sample)).toEqual([])
    await expect(
      extractOfficeMedia(new File([sample], "sample.xlsx"))
    ).rejects.toThrow("Office document part missing")
    await expect(
      extractOfficeMedia(new File(["not a document"], "wrong.docx"))
    ).rejects.toThrow("File format is not recognized")
  })

  it("follows only internal media relationships and keeps both files when part names match", async () => {
    const sample = await officePackage(
      "sample.docx",
      "word/document.xml",
      "wordprocessingml.document",
      {
        "word/media/image.png": "ordinary media",
        "assets/image.png": "custom media folder",
        "word/assets/image%20name.png": "escaped part name",
        "external.png": "external target",
        "word/_rels/document.xml.rels": `<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
         <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="../assets/image.png"/>
         <Relationship Id="rId2" Type="http://purl.oclc.org/ooxml/officeDocument/relationships/image" Target="assets/image%20name.png"/>
         <Relationship Id="rId3" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="../external.png" TargetMode="External"/>
        </Relationships>`,
      }
    )
    const media = await extractOfficeMedia(sample)
    expect(
      Object.fromEntries(
        await Promise.all(
          media.map(async ({ file }) => [file.name, await file.text()])
        )
      )
    ).toEqual({
      "image.png": "ordinary media",
      "image (2).png": "custom media folder",
      "image%20name.png": "escaped part name",
    })
  })

  it("keeps a stored part name from becoming a path when saved", async () => {
    const sample = await officePackage(
      "sample.docx",
      "word/document.xml",
      "wordprocessingml.document",
      { "word/media/C:assets\\image.png": "bytes" }
    )
    const media = await extractOfficeMedia(sample)
    expect(media[0]?.file.name).toBe("C_assets_image.png")
    expect(await media[0]?.file.text()).toBe("bytes")
  })
})
