import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "developer",
  icon: "arrow-left-right",
  tags: [
    "isz",
    "iso",
    "ultraiso",
    "compressed disc image",
    "decompress",
    "converter",
  ],
  relatedGroups: ["optical-disc-images"],
  relatedTools: [
    "iso-viewer",
    "mdf-to-iso-converter",
    "bin-cue-to-iso-converter",
  ],
})
