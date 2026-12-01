import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "json",
  icon: "binary",
  tags: [
    "cbor",
    "messagepack",
    "msgpack",
    "json",
    "binary",
    "hex",
    "base64",
    "converter",
  ],
  relatedGroups: ["binary-data-formats"],
  relatedTools: ["binary-plist-json-converter", "hex-editor"],
})
