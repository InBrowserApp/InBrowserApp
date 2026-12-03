import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "video",
  icon: "file-check",
  tags: [
    "dcp",
    "digital cinema",
    "cpl viewer",
    "pkl",
    "assetmap",
    "smpte",
    "interop",
  ],
  relatedGroups: ["media-inspection"],
  relatedTools: ["media-info-viewer", "subtitle-checker"],
})
