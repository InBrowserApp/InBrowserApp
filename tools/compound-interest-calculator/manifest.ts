import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "finance",
  relatedGroups: ["interest-calculations"],
  icon: "chart-no-axes-column-increasing",
  tags: ["finance", "savings", "investment", "compound interest", "calculator"],
})
