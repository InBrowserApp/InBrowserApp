import { graphHeight, graphWidth } from "./graph"

export function chartSvg(svg: SVGSVGElement) {
  const copy = svg.cloneNode(true) as SVGSVGElement
  copy.removeAttribute("class")
  return new Blob([new XMLSerializer().serializeToString(copy)], {
    type: "image/svg+xml;charset=utf-8",
  })
}

export async function chartPng(svg: Blob) {
  const url = URL.createObjectURL(svg)
  try {
    const image = new Image()
    image.src = url
    await image.decode()
    const canvas = document.createElement("canvas")
    canvas.width = graphWidth * 3
    canvas.height = graphHeight * 3
    canvas.getContext("2d")!.drawImage(image, 0, 0, canvas.width, canvas.height)
    return await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(
        (blob) =>
          blob ? resolve(blob) : reject(new Error("Could not encode PNG")),
        "image/png"
      )
    })
  } finally {
    URL.revokeObjectURL(url)
  }
}
