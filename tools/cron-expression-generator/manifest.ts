import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "time",
  relatedGroups: ["cron-expressions"],
  relatedTools: ["cron-expression-parser"],
  icon: "clock3",
  tags: ["cron", "generator", "schedule", "time", "unix"],
})
