import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "developer",
  icon: "file-diff",
  tags: [
    "env diff",
    "compare .env files",
    "dotenv",
    "environment variables",
    "missing keys",
    ".env.example",
    "configuration",
    "DevOps",
  ],
  relatedGroups: ["configuration-formats"],
  relatedTools: ["env-converter", "text-diff", "list-comparer"],
})
