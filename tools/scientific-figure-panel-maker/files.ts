import { figureWidth } from "./figure"
import type { Panel } from "./figure"

const rasterTypes = {
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
}

function dataUrl(file: Blob) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result))
    reader.onerror = () => reject(reader.error)
    reader.readAsDataURL(file)
  })
}

export async function readPanel(file: File, id: number): Promise<Panel> {
  const extension = file.name
    .split(".")
    .pop()
    ?.toLowerCase() as keyof typeof rasterTypes
  const type =
    !file.type || file.type === "application/octet-stream"
      ? rasterTypes[extension]
      : file.type
  if (!Object.values(rasterTypes).includes(type))
    throw new Error("Unsupported image type")
  const src = await dataUrl(
    file.type === type ? file : new Blob([file], { type })
  )
  const image = new Image()
  image.src = src
  await image.decode()
  return {
    id,
    name: file.name,
    src,
    width: image.naturalWidth,
    height: image.naturalHeight,
  }
}

export function figureSvg(svg: SVGSVGElement) {
  const graphic = svg.cloneNode(true) as SVGSVGElement
  graphic.removeAttribute("class")
  graphic
    .querySelectorAll("[data-preview]")
    .forEach((element) => element.remove())
  return new Blob([new XMLSerializer().serializeToString(graphic)], {
    type: "image/svg+xml;charset=utf-8",
  })
}

export async function figurePng(svg: Blob, height: number) {
  const url = URL.createObjectURL(svg)
  try {
    const image = new Image()
    image.src = url
    await image.decode()
    const scale = Math.min(2400 / figureWidth, 8192 / height)
    const canvas = document.createElement("canvas")
    canvas.width = Math.round(figureWidth * scale)
    canvas.height = Math.round(height * scale)
    const context = canvas.getContext("2d")!
    context.drawImage(image, 0, 0, canvas.width, canvas.height)
    return await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob((blob) => {
        if (blob) resolve(blob)
        else reject(new Error("Could not encode PNG"))
      }, "image/png")
    })
  } finally {
    URL.revokeObjectURL(url)
  }
}
