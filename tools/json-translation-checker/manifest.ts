import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "developer",
  secondaryCategories: ["json"],
  icon: "languages",
  relatedGroups: ["localization-files"],
  relatedTools: [
    "xliff-po-translation-checker",
    "json-diff-path",
    "json-key-sorter",
  ],
  tags: [
    "JSON translation checker",
    "i18n",
    "localization",
    "missing translation keys",
    "locale files",
    "placeholders",
    "i18next",
  ],
})
