import {
  BlobReader,
  TextWriter,
  ZipReader,
  type FileEntry,
} from "@zip.js/zip.js"
import { feedFiles, parseFeed, requiredFiles, type FeedFiles } from "./feed"

export async function openArchive(file: Blob) {
  const reader = new ZipReader(new BlobReader(file), { useWebWorkers: false })
  try {
    type Name = (typeof feedFiles)[number]
    const directories = new Map<string, Map<Name, FileEntry>>()
    for (const entry of await reader.getEntries()) {
      if (entry.directory) continue
      const path = entry.filename.replaceAll("\\", "/").replace(/^\.\//, "")
      const split = path.lastIndexOf("/") + 1
      const name = feedFiles.find((name) => name === path.slice(split))
      if (!name) continue
      const directory = path.slice(0, split)
      const contents = directories.get(directory) ?? new Map()
      contents.set(name, entry)
      directories.set(directory, contents)
    }
    const score = (contents: Map<Name, FileEntry>) =>
      requiredFiles.filter((file) => contents.has(file)).length
    const contents = [...directories.entries()].sort(
      ([a, left], [b, right]) =>
        score(right) - score(left) || a.length - b.length
    )[0]?.[1]
    const files: FeedFiles = {}
    for (const [name, entry] of contents ?? []) {
      files[name] = await entry.getData(new TextWriter())
    }
    return parseFeed(files)
  } finally {
    await reader.close()
  }
}
