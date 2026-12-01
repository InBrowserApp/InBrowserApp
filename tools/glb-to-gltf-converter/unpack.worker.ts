import { createZip } from "@workspace/archive/write-zip"
import { unpackGlb } from "./core/unpack"

async function packageGlb(file: File) {
  const { zipName, gltf, bin, textures, external } = await unpackGlb(file)
  const modelFiles = bin ? [gltf, bin] : [gltf]
  const items = [
    ...modelFiles.map((file) => ({ file, path: file.name })),
    ...textures,
  ]
  const zip = await createZip(items, 3, new AbortController().signal, () => {})
  return {
    kind: "ready" as const,
    zip,
    zipName,
    modelFiles: modelFiles.map(({ name }) => name),
    textures: textures.map(({ file }) => file),
    external,
  }
}

export type PackageResult =
  | Awaited<ReturnType<typeof packageGlb>>
  | { kind: "unsupported" }

self.onmessage = async ({ data }: MessageEvent<File>) => {
  try {
    self.postMessage(await packageGlb(data))
  } catch (error) {
    self.postMessage(
      error instanceof Error && error.cause === "extraChunks"
        ? { kind: "unsupported" }
        : null
    )
  }
}
