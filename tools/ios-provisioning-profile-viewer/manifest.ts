import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "developer",
  icon: "signature",
  tags: [
    "ios",
    "mobileprovision",
    "provisioning profile",
    "xcode",
    "code signing",
    "entitlements",
    "bundle identifier",
    "team id",
  ],
  relatedGroups: ["mobile-app-inspection"],
  relatedTools: ["ipa-metadata-viewer", "binary-plist-json-converter"],
})
