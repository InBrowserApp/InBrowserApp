import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "developer",
  icon: "layers",
  tags: ["kubernetes", "k8s", "yaml", "manifest", "validator", "devops"],
  relatedGroups: ["configuration-validation"],
  relatedTools: ["docker-compose-validator", "yaml-to-json-converter"],
})
