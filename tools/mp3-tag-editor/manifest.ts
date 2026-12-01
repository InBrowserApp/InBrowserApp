import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "audio",
  icon: "file-pen-line",
  tags: ["mp3", "id3", "audio", "tags", "metadata", "album", "cover", "editor"],
  relatedGroups: ["audio-file-preparation"],
  relatedTools: ["lossless-audio-converter", "media-info-viewer"],
})
