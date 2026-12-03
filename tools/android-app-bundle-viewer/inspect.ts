import { openZipArchive } from "@workspace/archive/zip"
import { readManifest } from "./read-manifest"

export async function inspectBundle(file: File) {
  const archive = await openZipArchive(file)
  try {
    const files = archive.entries.filter((entry) => entry.kind === "file")
    if (!files.some((entry) => entry.path === "BundleConfig.pb")) {
      throw new Error("Missing Android bundle configuration")
    }

    const modules = new Map<string, Set<string>>()
    for (const { path } of files) {
      const manifest = /^([^/]+)\/manifest\/AndroidManifest\.xml$/.exec(path)
      if (manifest) modules.set(manifest[1]!, new Set())
    }
    const base = await archive.readEntry("base/manifest/AndroidManifest.xml")
    const manifest = readManifest(new Uint8Array(await base.arrayBuffer()))

    for (const { path } of files) {
      const library = /^([^/]+)\/lib\/([^/]+)\/[^/]+\.so$/.exec(path)
      if (library) modules.get(library[1]!)?.add(library[2]!)
    }

    return {
      ...manifest,
      modules: Array.from(modules, ([name, abis]) => ({
        name,
        abis: [...abis].sort(),
      })).sort((left, right) =>
        left.name === "base"
          ? -1
          : right.name === "base"
            ? 1
            : left.name.localeCompare(right.name)
      ),
    }
  } finally {
    await archive.dispose()
  }
}

export type Bundle = Awaited<ReturnType<typeof inspectBundle>>
