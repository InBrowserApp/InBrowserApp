import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "image",
  icon: "sparkles",
  relatedGroups: ["image-dimensions"],
  tags: [
    "screenshot beautifier",
    "screenshot editor",
    "screenshot background",
    "gradient background",
    "rounded corners",
    "drop shadow",
    "padding",
    "screenshot mockup",
  ],
  relatedTools: [
    "screenshot-redactor",
    "add-border-to-image",
    "code-screenshot-generator",
    "image-cropper",
  ],
})
