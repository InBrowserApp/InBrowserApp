import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "developer",
  icon: "binary",
  tags: [
    "hex",
    "hexadecimal",
    "binary",
    "ascii",
    "byte",
    "offset",
    "editor",
    "viewer",
  ],
  relatedGroups: ["file-inspection"],
  relatedTools: ["file-type-detector", "cbor-messagepack-converter"],
})
