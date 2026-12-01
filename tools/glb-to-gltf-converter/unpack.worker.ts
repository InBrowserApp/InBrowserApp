import { createZip } from "@workspace/archive/write-zip"
import { unpackGlb } from "./core/unpack"

async function packageGlb(file: File) {
  const { zipName, gltf, bin, textures, external } = await unpackGlb(file)
  const items = [{ file: gltf, path: gltf.name }]
  if (bin) items.push({ file: bin, path: bin.name })
  items.push(...textures)
  const zip = await createZip(items, 3, new AbortController().signal, () => {})
  return {
    zip,
    zipName,
    modelFiles: [gltf.name, ...(bin ? [bin.name] : [])],
    textures: textures.map(({ file }) => file),
    external,
  }
}

export type PackageResult = Awaited<ReturnType<typeof packageGlb>>

self.onmessage = async ({ data }: MessageEvent<File>) => {
  try {
    self.postMessage(await packageGlb(data))
  } catch {
    self.postMessage(null)
  }
}
