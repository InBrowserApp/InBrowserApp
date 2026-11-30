export async function readCoverImage(file: File) {
  const bytes = new Uint8Array(await file.slice(0, 8).arrayBuffer())
  const jpeg = bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff
  const png = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a].every(
    (value, index) => bytes[index] === value
  )
  if (!jpeg && !png) throw new Error("Unsupported cover image")
  const blob = file.slice(0, file.size, jpeg ? "image/jpeg" : "image/png")
  const image = await createImageBitmap(blob)
  image.close()
  return blob
}
