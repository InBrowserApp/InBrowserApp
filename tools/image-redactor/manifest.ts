import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "image",
  icon: "eye-off",
  tags: ["image", "privacy", "redact", "blur", "mosaic", "pixelate", "censor"],
  relatedGroups: ["image-privacy"],
  relatedTools: [
    "screenshot-redactor",
    "image-metadata-cleaner",
    "image-cropper",
  ],
})
