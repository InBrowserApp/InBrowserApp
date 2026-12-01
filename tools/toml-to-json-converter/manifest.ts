import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "json",
  icon: "file-json-2",
  tags: ["code", "json", "toml", "converter"],
  relatedGroups: ["json-toml"],
  relatedTools: ["json-to-toml-converter", "toml-to-yaml-converter"],
})
