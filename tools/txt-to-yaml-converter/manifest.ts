import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "json",
  secondaryCategories: ["text"],
  icon: "list-tree",
  tags: [
    "TXT to YAML",
    "TXT to YML",
    "text to YAML",
    "YAML list",
    "YAML sequence",
    "multiline string",
  ],
  relatedGroups: ["json-yaml"],
  relatedTools: [
    "json-to-yaml-converter",
    "toml-to-yaml-converter",
    "env-converter",
    "yaml-to-json-converter",
  ],
})
