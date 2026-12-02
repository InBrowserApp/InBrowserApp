import { BlobSource, Input, MATROSKA, MP4, QTFF, WEBM } from "mediabunny"

export async function hasSingleVideoTrack(file: File) {
  const input = new Input({
    formats: [MP4, QTFF, WEBM, MATROSKA],
    source: new BlobSource(file),
  })
  try {
    return (await input.getVideoTracks()).length === 1
  } catch {
    return false
  } finally {
    input.dispose()
  }
}
