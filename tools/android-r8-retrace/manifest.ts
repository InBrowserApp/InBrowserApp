import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "developer",
  icon: "terminal",
  tags: [
    "android",
    "r8",
    "retrace",
    "proguard",
    "stack trace",
    "deobfuscate",
    "mapping.txt",
    "crash",
  ],
  relatedGroups: ["mobile-app-inspection"],
  relatedTools: ["apk-manifest-viewer", "text-log-viewer"],
})
