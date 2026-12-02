import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "developer",
  icon: "disc",
  tags: ["bin", "cue", "cdrwin", "cd image", "disc image", "open", "extract"],
  relatedGroups: ["optical-disc-images"],
  relatedTools: ["iso-viewer", "mdf-viewer"],
})
