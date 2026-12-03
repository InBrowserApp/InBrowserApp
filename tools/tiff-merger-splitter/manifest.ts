import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "image",
  secondaryCategories: ["document"],
  icon: "merge",
  tags: [
    "tiff",
    "tif",
    "multipage",
    "merge",
    "split",
    "extract",
    "scan",
    "fax",
  ],
  relatedTools: ["image-viewer", "pdf-merger", "pdf-splitter"],
})
