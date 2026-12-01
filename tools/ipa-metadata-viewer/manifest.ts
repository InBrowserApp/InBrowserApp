import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "developer",
  icon: "archive",
  tags: [
    "ios",
    "ipad",
    "ipa",
    "info.plist",
    "bundle identifier",
    "app metadata",
    "viewer",
  ],
  relatedGroups: ["mobile-app-inspection"],
  relatedTools: ["apk-manifest-viewer", "archive-viewer"],
})
