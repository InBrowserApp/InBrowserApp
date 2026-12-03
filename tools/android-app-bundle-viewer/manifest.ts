import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "developer",
  icon: "box",
  tags: [
    "android",
    "aab",
    "android app bundle",
    "aab viewer",
    "bundletool",
    "androidmanifest.xml",
    "package",
    "version code",
    "module",
    "abi",
    "google play",
  ],
  relatedGroups: ["mobile-app-inspection"],
  relatedTools: [
    "apk-manifest-viewer",
    "apk-permission-comparison",
    "archive-viewer",
  ],
})
