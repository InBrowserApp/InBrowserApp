import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "developer",
  icon: "columns-2",
  tags: ["apk", "android", "permission", "manifest", "compare", "diff", "sdk"],
  relatedGroups: ["mobile-app-inspection"],
  relatedTools: [
    "apk-manifest-viewer",
    "file-checksum-verifier",
    "binary-file-comparison",
  ],
})
