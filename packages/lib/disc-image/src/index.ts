import { openIsz } from "./isz"
import { blobSource, utf8 } from "./source"
import { openDiscVolume } from "./volume"

export async function openDiscImage(file: Blob) {
  const source = blobSource(file)
  const signature = utf8.decode(await source.read(0, 4))
  return openDiscVolume(signature === "IsZ!" ? await openIsz(source) : source)
}

export { MissingCueFiles, openCueImage, prepareCueIso } from "./cue"
export { openCueAudio } from "./cue-audio"
export { openFloppyImage } from "./fat"
export {
  isCueFile,
  listCueFilenames,
  MultipleCueImages,
  resumeCueSelection,
  selectCueFiles,
} from "./cue-selection"
export { IncompatibleMdfTrack, openMdfImage, prepareMdfIso } from "./mdf"
export {
  MissingMdfFile,
  MultipleMdfImages,
  selectMdfFiles,
  resumeMdfSelection,
} from "./mdf-selection"
export { prepareIszIso } from "./isz"
export type { IsoOutput } from "./iso-output"
export { DiscError } from "./source"
export type {
  DiscErrorCode,
  DiscFile,
  DiscFolder,
  DiscEntry,
  DiscVolume,
} from "./source"
