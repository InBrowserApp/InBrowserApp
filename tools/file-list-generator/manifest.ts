import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "document",
  relatedTools: ["folder-compare", "batch-file-renamer", "csv-editor"],
  icon: "list-tree",
  tags: [
    "folder",
    "directory",
    "file list",
    "filenames",
    "paths",
    "inventory",
    "csv",
    "excel",
  ],
})
