import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "math",
  icon: "binary",
  tags: [
    "number base",
    "base converter",
    "binary",
    "hexadecimal",
    "radix",
    "developer tools",
  ],
  relatedGroups: ["number-notation"],
  relatedTools: [
    "uuid-base64-hex-decimal-octal-binary-converter",
    "base16-encoder",
  ],
})
