import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "image",
  secondaryCategories: ["document"],
  icon: "signature",
  relatedTools: ["sign-pdf", "transparent-image-trimmer", "image-resizer"],
  tags: [
    "online signature maker",
    "signature generator",
    "draw signature",
    "type signature",
    "handwritten signature",
    "transparent PNG",
    "signature image",
  ],
})
