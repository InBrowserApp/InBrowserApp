import { adjust, type VolumeRequest } from "../core/volume"
self.onmessage = ({ data }: MessageEvent<VolumeRequest>) =>
  self.postMessage(adjust(data))
