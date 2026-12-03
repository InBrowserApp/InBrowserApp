import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "crypto",
  relatedGroups: ["secure-credentials"],
  relatedTools: ["random-password-generator"],
  icon: "lock",
  tags: ["password", "security", "strength", "validator"],
})
