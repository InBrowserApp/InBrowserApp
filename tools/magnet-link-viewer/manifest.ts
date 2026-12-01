import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["peer-file-transfer"],
  relatedTools: ["torrent-downloader", "torrent-file-viewer"],
  category: "network",
  icon: "magnet",
  tags: ["bittorrent", "torrent", "magnet", "info hash", "metadata"],
})
