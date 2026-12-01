import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "developer",
  icon: "file-cog",
  tags: [
    "env",
    "dotenv",
    "json",
    "yaml",
    "converter",
    "environment",
    "config",
    "devops",
  ],
  relatedGroups: ["configuration-formats"],
  relatedTools: ["yaml-to-json-converter", "toml-to-json-converter"],
})
