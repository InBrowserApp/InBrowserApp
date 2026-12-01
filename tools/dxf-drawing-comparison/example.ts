import originalUrl from "./fixtures/plate-original.dxf?url"
import revisedUrl from "./fixtures/plate-revised.dxf?url"

export async function examplePair() {
  async function read(url: string, name: string) {
    const response = await fetch(url)
    if (!response.ok) throw new Error("Example unavailable")
    return new File([await response.blob()], name, { type: "application/dxf" })
  }

  const [before, after] = await Promise.all([
    read(originalUrl, "plate-original.dxf"),
    read(revisedUrl, "plate-revised.dxf"),
  ])
  return { before, after }
}
