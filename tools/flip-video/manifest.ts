import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "video",
  icon: "arrow-left-right",
  relatedGroups: ["video-editing"],
  relatedTools: [
    "video-cropper",
    "video-reverser",
    "video-trimmer",
    "video-compressor",
  ],
  tags: [
    "flip video",
    "mirror video",
    "horizontal flip",
    "vertical flip",
    "video flipper",
    "mirror MP4",
    "selfie video",
  ],
})
