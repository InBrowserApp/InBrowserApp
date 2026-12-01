import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "developer",
  icon: "archive",
  tags: [
    "zip",
    "archive",
    "compress",
    "pack",
    "folder",
    "offline",
    "password",
    "encryption",
    "aes-256",
  ],
  relatedGroups: ["archive-files"],
  relatedTools: ["archive-viewer", "7z-to-zip-converter"],
})
