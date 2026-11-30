import {
  ADTS,
  BlobSource,
  FLAC,
  Input,
  MP3,
  MP4,
  OGG,
  QTFF,
  WAVE,
  WEBM,
} from "mediabunny"

export async function decodeStereoFile(file: File) {
  const input = new Input({
    formats: [WAVE, FLAC, MP3, MP4, OGG, ADTS, WEBM, QTFF],
    source: new BlobSource(file),
  })
  let sampleRate = 48_000
  try {
    const track = await input.getPrimaryAudioTrack()
    if (track) sampleRate = await track.getSampleRate()
  } catch {
    // The browser can decode some formats that the metadata reader does not recognize.
  } finally {
    input.dispose()
  }
  const context = new OfflineAudioContext(2, 1, sampleRate)
  return context.decodeAudioData(await file.arrayBuffer())
}
