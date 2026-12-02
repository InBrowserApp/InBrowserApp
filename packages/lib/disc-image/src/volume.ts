import { openIso9660 } from "./iso9660"
import { DiscError, SECTOR_SIZE } from "./source"
import { openUdf } from "./udf"

import type { DiscSource, DiscVolume } from "./source"

export async function openDiscVolume(source: DiscSource) {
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

export async function volumeIfReadable(
  open: () => Promise<DiscVolume | undefined>
) {
  try {
    const volume = await open()
    if (!volume) return undefined
    // Test the root so a bad candidate or an older unavailable session can be skipped.
    const root = await volume.root.list()
    return { ...volume, root: { ...volume.root, list: async () => root } }
  } catch (error) {
    if (!(error instanceof DiscError) && !(error instanceof RangeError))
      throw error
    return undefined
  }
}
