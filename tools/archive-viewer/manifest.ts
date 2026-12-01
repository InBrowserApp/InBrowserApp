import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "developer",
  icon: "archive",
  tags: [
    "archive",
    "zip",
    "tar",
    "gzip",
    "7z",
    "rar",
    "zstd",
    "xz",
    "bzip2",
    "viewer",
    "offline",
  ],
  relatedGroups: ["archive-files"],
  relatedTools: ["7z-to-zip-converter", "rar-to-zip-converter", "zip-creator"],
})
