import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "json",
  icon: "file-json-2",
  tags: ["code", "yaml", "toml", "converter"],
  relatedGroups: ["yaml-toml"],
  relatedTools: ["toml-to-yaml-converter", "yaml-to-json-converter"],
})
