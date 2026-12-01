import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "time",
  relatedGroups: ["cron-expressions"],
  relatedTools: ["cron-expression-generator"],
  icon: "clock3",
  tags: ["cron", "schedule", "parser", "unix", "time", "automation"],
})
