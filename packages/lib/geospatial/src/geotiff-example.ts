import sampleUrl from "./elevation-example.tif?url"

export async function exampleGeoTiff() {
  const response = await fetch(sampleUrl)
  if (!response.ok) throw new Error("Sample is unavailable")
  return new File([await response.blob()], "elevation-example.tif", {
    type: "image/tiff",
  })
}
