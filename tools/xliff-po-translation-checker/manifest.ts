import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "developer",
  icon: "languages",
  relatedGroups: ["localization-files"],
  relatedTools: ["text-diff", "xml-schema-validator"],
  tags: [
    "xliff",
    "xlf",
    "po",
    "gettext",
    "localization",
    "translation",
    "qa",
    "validator",
    "placeholder checker",
  ],
})
