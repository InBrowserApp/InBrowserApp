import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "pdf",
  secondaryCategories: ["document"],
  icon: "presentation",
  relatedGroups: ["pptx-presentation", "pdf-image-conversion"],
  relatedTools: [
    "pptx-to-pdf-converter",
    "pptx-viewer",
    "pdf-to-image-converter",
    "pdf-text-extractor",
  ],
  tags: [
    "PDF to PowerPoint",
    "PDF to PPTX",
    "PDF to PPT",
    "PDF slides",
    "presentation",
    "image slides",
    "convert PDF to PowerPoint",
  ],
})
