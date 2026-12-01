import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  relatedGroups: ["peer-file-transfer"],
  relatedTools: ["torrent-file-viewer", "magnet-link-viewer"],
  category: "network",
  icon: "download",
  tags: ["bittorrent", "torrent", "downloader", "magnet", "webtorrent"],
})
