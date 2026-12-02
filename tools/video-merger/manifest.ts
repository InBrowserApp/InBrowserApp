import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "video",
  icon: "merge",
  tags: [
    "video",
    "merge",
    "join",
    "combine",
    "concatenate",
    "clips",
    "mp4",
    "mov",
    "webm",
    "mkv",
  ],
  relatedGroups: ["video-editing"],
  relatedTools: ["video-trimmer", "video-compressor", "mov-to-mp4-converter"],
})
