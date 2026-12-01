import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "developer",
  icon: "file-check",
  tags: ["docker", "compose", "docker-compose", "yaml", "validator", "devops"],
  relatedGroups: ["container-configuration"],
  relatedTools: [
    "docker-run-to-compose-converter",
    "kubernetes-yaml-validator",
  ],
})
