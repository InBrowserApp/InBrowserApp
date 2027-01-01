import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "document",
  secondaryCategories: ["image"],
  icon: "paw-print",
  relatedTools: [
    "image-cropper",
    "pdf-tiler",
    "image-resizer",
    "photo-contact-sheet-generator",
  ],
  tags: [
    "lost dog flyer",
    "missing cat poster",
    "lost pet poster",
    "missing pet flyer template",
    "printable lost dog sign",
    "found pet",
    "JPG",
    "PDF",
  ],
})
