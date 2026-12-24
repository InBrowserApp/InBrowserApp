import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "document",
  secondaryCategories: ["pdf", "text"],
  icon: "printer",
  tags: [
    "TXT to PDF",
    "text to PDF",
    "plain text",
    "print text",
    "save as PDF",
    "log file",
    "selectable text",
    "A4",
    "US Letter",
  ],
  relatedTools: [
    "pdf-text-extractor",
    "markdown-to-pdf-converter",
    "online-notepad",
    "text-encoding-converter",
  ],
})
