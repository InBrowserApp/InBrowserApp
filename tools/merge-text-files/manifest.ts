import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "text",
  secondaryCategories: ["document"],
  icon: "merge",
  tags: [
    "merge text files",
    "combine TXT",
    "join text files",
    "concatenate",
    "append logs",
    "Markdown",
    "UTF-8",
  ],
  relatedTools: [
    "text-encoding-converter",
    "text-log-viewer",
    "merge-csv-files",
    "file-splitter-joiner",
  ],
})
