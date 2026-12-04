export type TrackMetadata = {
  title: string | undefined
  artist: string | undefined
  cover: Blob | undefined
}

const coverTypes = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
  "image/bmp",
  "image/avif",
  "image/*",
])

export async function readTrackMetadata(
  file: File,
  signal: AbortSignal,
  includeCover = false
): Promise<TrackMetadata | null> {
  try {
    const { BlobSource, Input, MP3, FLAC, MP4, QTFF, OGG, WAVE, ADTS, WEBM } =
      await import("mediabunny")
    signal.throwIfAborted()
    const input = new Input({
      source: new BlobSource(file),
      formats: [MP3, FLAC, MP4, QTFF, OGG, WAVE, ADTS, WEBM],
    })
    const dispose = () => input.dispose()
    signal.addEventListener("abort", dispose, { once: true })
    try {
      const tags = await input.getMetadataTags()
      const title = tags.title?.trim() || undefined
      const artist = tags.artist?.trim() || undefined
      const pictures = includeCover
        ? tags.images?.filter(
            (picture) =>
              picture.data.byteLength > 0 &&
              coverTypes.has(picture.mimeType.toLowerCase())
          )
        : undefined
      const picture =
        pictures?.find(({ kind }) => kind === "coverFront") ?? pictures?.[0]
      const mime = picture?.mimeType.toLowerCase()
      const cover = picture
        ? new Blob([picture.data.slice()], {
            type: mime === "image/*" ? "" : mime,
          })
        : undefined
      return title || artist || cover ? { title, artist, cover } : null
    } finally {
      signal.removeEventListener("abort", dispose)
      dispose()
    }
  } catch {
    return null
  }
}
