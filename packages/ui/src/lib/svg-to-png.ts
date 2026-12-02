export async function exportPng(src: string, scale = 2) {
  const image = new Image()
  image.src = src
  await image.decode()

  const canvas = document.createElement("canvas")
  canvas.width = image.naturalWidth * scale
  canvas.height = image.naturalHeight * scale
  try {
    const context = canvas.getContext("2d")
    if (!context) throw new Error("Canvas unavailable")
    context.drawImage(image, 0, 0, canvas.width, canvas.height)
    return await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob((blob) => {
        if (blob) resolve(blob)
        else reject(new Error("PNG encoding failed"))
      }, "image/png")
    })
  } finally {
    canvas.width = canvas.height = 0
  }
}
