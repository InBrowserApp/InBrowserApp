import { readPhoto, type Photo } from "./core/metadata"

self.onmessage = async ({ data }: MessageEvent<File[]>) => {
  const photos: Photo[] = []
  for (const file of data) photos.push(await readPhoto(file))
  self.postMessage(photos)
}
