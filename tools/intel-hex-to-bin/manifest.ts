import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "developer",
  icon: "cpu",
  tags: [
    "intel hex",
    "hex to bin",
    "motorola s-record",
    "srec",
    "s19",
    "s28",
    "s37",
    "firmware",
    "binary",
    "memory map",
    "checksum",
  ],
  relatedGroups: ["file-inspection"],
  relatedTools: [
    "hex-editor",
    "binary-file-comparison",
    "file-checksum-verifier",
  ],
})
