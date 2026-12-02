import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "video",
  icon: "file-cog",
  tags: [
    "video",
    "metadata",
    "remove",
    "privacy",
    "gps",
    "location",
    "mp4",
    "mov",
  ],
  relatedGroups: ["video-editing"],
  relatedTools: [
    "image-metadata-cleaner",
    "video-pixelation",
    "mov-to-mp4-converter",
  ],
})
