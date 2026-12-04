import { openZipArchive } from "@workspace/archive/zip"

const pngSignature = [137, 80, 78, 71, 13, 10, 26, 10]

export async function readComposite(file: File): Promise<Blob | "missing"> {
  const archive = await openZipArchive(file, "archive")
  try {
    const mime = await archive.readEntry("mimetype")
    if ((await mime.text()).trim() !== "application/x-krita") {
      throw new Error("Expected a Krita archive")
    }

    const path = "mergedimage.png"
    if (
      !archive.entries.some(
        (entry) => entry.path === path && entry.kind === "file"
      )
    ) {
      return "missing"
    }

    const image = await archive.readEntry(path)
    const signature = new Uint8Array(
      await image.slice(0, pngSignature.length).arrayBuffer()
    )
    if (!pngSignature.every((byte, index) => byte === signature[index])) {
      throw new Error("Expected PNG data")
    }
    return image
  } finally {
    await archive.dispose()
  }
}
