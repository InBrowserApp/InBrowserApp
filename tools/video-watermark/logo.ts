import type { FrameSize } from "@workspace/local-media/frame"

export type Logo = FrameSize & { file: File }

export async function readLogo(file: File): Promise<Logo> {
  const url = URL.createObjectURL(file)
  try {
    const image = new Image()
    image.src = url
    await image.decode()
    const scale = Math.min(
      1,
      2048 / Math.max(image.naturalWidth, image.naturalHeight)
    )
    const width = Math.max(1, Math.round(image.naturalWidth * scale))
    const height = Math.max(1, Math.round(image.naturalHeight * scale))
    const canvas = document.createElement("canvas")
    canvas.width = width
    canvas.height = height
    const context = canvas.getContext("2d")!
    context.imageSmoothingQuality = "high"
    context.drawImage(image, 0, 0, width, height)
    const blob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob((png) => {
        if (png) resolve(png)
        else reject(new Error("Could not prepare the watermark"))
      })
    })
    return {
      width,
      height,
      file: new File([blob], "watermark.png", { type: "image/png" }),
    }
  } finally {
    URL.revokeObjectURL(url)
  }
}
