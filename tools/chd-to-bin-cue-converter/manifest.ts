import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "developer",
  icon: "arrow-left-right",
  tags: [
    "chd",
    "bin",
    "cue",
    "chdman",
    "cd image",
    "mixed-mode cd",
    "converter",
  ],
  relatedGroups: ["optical-disc-images"],
  relatedTools: ["bin-cue-viewer", "bin-cue-to-iso-converter"],
})
