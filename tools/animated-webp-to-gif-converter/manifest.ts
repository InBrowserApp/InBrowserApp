import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "image",
  icon: "film",
  tags: [
    "image",
    "animation",
    "gif",
    "converter",
    "offline",
    "webp",
    "animated-webp",
  ],
  relatedGroups: ["animated-image-conversion"],
  relatedTools: [
    "gif-to-animated-webp-converter",
    "animated-webp-to-apng-converter",
  ],
})
