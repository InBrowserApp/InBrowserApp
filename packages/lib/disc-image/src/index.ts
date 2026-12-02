import { openIsz } from "./isz"
import { blobSource, utf8 } from "./source"
import { openDiscVolume } from "./volume"

export async function openDiscImage(file: Blob) {
  const source = blobSource(file)
  const signature = utf8.decode(await source.read(0, 4))
  return openDiscVolume(signature === "IsZ!" ? await openIsz(source) : source)
}

export { MissingCueFiles, openCueImage } from "./cue"
export { openMdfImage } from "./mdf"
export { DiscError } from "./source"
export type {
  DiscErrorCode,
  DiscFile,
  DiscFolder,
  DiscEntry,
  DiscVolume,
} from "./source"
