import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "developer",
  icon: "file-cog",
  tags: [
    "docker",
    "dockerfile",
    "container",
    "syntax",
    "lint",
    "validator",
    "buildkit",
  ],
  relatedGroups: ["container-configuration"],
  relatedTools: ["docker-compose-validator", "docker-run-to-compose-converter"],
})
