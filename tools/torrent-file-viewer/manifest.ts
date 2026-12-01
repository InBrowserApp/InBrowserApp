import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["peer-file-transfer"],
  relatedTools: ["magnet-link-viewer", "torrent-downloader"],
  category: "network",
  icon: "file-text",
  tags: ["bittorrent", "torrent", "magnet", "info hash", "metadata"],
})
