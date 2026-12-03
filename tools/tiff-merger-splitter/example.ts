import front from "./fixtures/front.tif?url&inline"
import back from "./fixtures/back.tif?url&inline"
import scan from "./fixtures/scan.tif?url&inline"

function example(url: string, filename: string) {
  const bytes = Uint8Array.from(atob(url.split(",")[1]!), (character) =>
    character.charCodeAt(0)
  )
  return new File([bytes], filename, { type: "image/tiff" })
}

export function mergeExamples() {
  return [example(front, "scan-front.tif"), example(back, "scan-back.tif")]
}

export function splitExample() {
  return example(scan, "archived-scan.tif")
}
