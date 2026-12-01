import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "json",
  icon: "binary",
  tags: [
    "binary plist",
    "bplist",
    "property list",
    "json",
    "apple",
    "converter",
  ],
  relatedGroups: ["binary-data-formats"],
  relatedTools: ["json-formatter", "cbor-messagepack-converter"],
})
