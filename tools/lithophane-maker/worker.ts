import { createLithophaneStl, type Panel, type PhotoGrid } from "./core/mesh"

export type BuildRequest = { grid: PhotoGrid; panel: Panel }

self.onmessage = ({ data }: MessageEvent<BuildRequest>) => {
  self.postMessage(createLithophaneStl(data.grid, data.panel))
}
