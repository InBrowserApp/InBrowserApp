import { readRide } from "./fit"
self.onmessage = async ({ data }: MessageEvent<File>) =>
  self.postMessage(await readRide(data))
