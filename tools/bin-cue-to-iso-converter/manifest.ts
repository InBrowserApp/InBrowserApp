import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "developer",
  icon: "arrow-left-right",
  tags: ["bin", "cue", "iso", "cdrwin", "disc image", "converter"],
  relatedGroups: ["optical-disc-images"],
  relatedTools: ["bin-cue-viewer", "iso-viewer", "mdf-to-iso-converter"],
})
