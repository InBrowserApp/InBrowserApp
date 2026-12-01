import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "web",
  icon: "binary",
  tags: [
    "number base",
    "base converter",
    "binary",
    "hexadecimal",
    "radix",
    "developer tools",
  ],
  relatedGroups: ["number-bases"],
  relatedTools: [
    "base16-encoder",
    "uuid-base64-hex-decimal-octal-binary-converter",
  ],
})
