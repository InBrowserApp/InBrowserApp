import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "video",
  secondaryCategories: ["spreadsheet"],
  icon: "table-2",
  relatedGroups: ["video-editing"],
  relatedTools: ["timecode-calculator", "csv-editor", "video-trimmer"],
  tags: [
    "edl",
    "cmx 3600",
    "fcpxml",
    "final cut pro",
    "clip list",
    "edit decision list",
    "csv",
    "timecode",
    "post-production",
  ],
})
