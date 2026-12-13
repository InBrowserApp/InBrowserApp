import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "pdf",
  secondaryCategories: ["document"],
  icon: "file-text",
  tags: [
    "pdf",
    "markdown",
    "md",
    "text",
    "converter",
    "notes",
    "headings",
    "local",
  ],
  relatedGroups: ["pdf-content-extraction", "markdown-authoring"],
  relatedTools: [
    "pdf-ocr",
    "pdf-text-extractor",
    "markdown-previewer",
    "markdown-to-pdf-converter",
  ],
})
