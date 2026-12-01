import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "developer",
  icon: "network",
  tags: ["code", "docker", "compose", "converter", "devops"],
  relatedGroups: ["container-configuration"],
  relatedTools: ["docker-compose-validator"],
})
