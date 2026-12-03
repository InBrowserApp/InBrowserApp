import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "document",
  icon: "monitor",
  tags: [
    "odp",
    "opendocument",
    "libreoffice",
    "openoffice",
    "impress",
    "slides",
    "presentation",
    "viewer",
  ],
  relatedTools: ["ppt-viewer", "pptx-viewer", "pdf-viewer"],
})
