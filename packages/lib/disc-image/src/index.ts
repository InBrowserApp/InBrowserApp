import { openIso9660 } from "./iso9660"
import { openIsz } from "./isz"
import { blobSource, DiscError, SECTOR_SIZE, utf8 } from "./source"
import { openUdf } from "./udf"

import type { DiscSource } from "./source"

export async function openDiscImage(file: Blob) {
  const source = blobSource(file)
  const signature = utf8.decode(await source.read(0, 4))
  return openDiscVolume(signature === "IsZ!" ? await openIsz(source) : source)
}

async function openDiscVolume(source: DiscSource) {
  // UDF bridge images can expose only a small compatibility folder in ISO 9660.
  const udf = await openUdf(source).catch((error: unknown) => {
    if (!(error instanceof DiscError) || error.code !== "unsupportedFilesystem")
      throw error
    return undefined
  })
  const volume = udf ?? (await openIso9660(source))
  if (!volume) {
    throw new DiscError(
      source.size < 17 * SECTOR_SIZE ? "invalidImage" : "unsupportedFilesystem"
    )
  }
  return volume
}

export { DiscError } from "./source"
export type {
  DiscErrorCode,
  DiscFile,
  DiscFolder,
  DiscEntry,
  DiscVolume,
} from "./source"
