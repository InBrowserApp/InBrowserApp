import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "developer",
  icon: "file-cog",
  tags: [
    "android",
    "apk",
    "axml",
    "androidmanifest.xml",
    "permissions",
    "manifest",
    "viewer",
  ],
  relatedGroups: ["mobile-app-inspection"],
  relatedTools: ["ipa-metadata-viewer", "archive-viewer"],
})
