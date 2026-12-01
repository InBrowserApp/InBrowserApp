import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "json",
  icon: "file-json-2",
  tags: ["code", "toml", "yaml", "converter"],
  relatedGroups: ["yaml-toml"],
  relatedTools: ["yaml-to-toml-converter", "toml-to-json-converter"],
})
