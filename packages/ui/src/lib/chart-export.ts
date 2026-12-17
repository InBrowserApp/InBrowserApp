export function chartSvg(svg: SVGSVGElement) {
  const copy = svg.cloneNode(true) as SVGSVGElement
  copy.removeAttribute("class")
  const xml = new XMLSerializer().serializeToString(copy)
  const safe = xml.replace(
    // oxlint-disable-next-line no-control-regex -- XML 1.0 excludes these characters.
    /[\u0000-\u0008\u000b\u000c\u000e-\u001f\ufffe\uffff]/gu,
    " "
  )
  return new Blob([safe], {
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
    const scale = 3
    canvas.width = image.naturalWidth * scale
    canvas.height = image.naturalHeight * scale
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
