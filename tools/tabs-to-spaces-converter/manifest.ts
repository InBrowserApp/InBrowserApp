import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "text",
  secondaryCategories: ["developer"],
  icon: "indent-increase",
  relatedGroups: ["text-cleanup"],
  tags: [
    "tabs to spaces",
    "spaces to tabs",
    "indentation converter",
    "tab width",
    "expand tabs",
    "tab stops",
    "convert indentation",
  ],
  relatedTools: [
    "remove-extra-spaces",
    "unicode-invisible-character-checker",
    "text-diff",
    "text-wrapper",
  ],
})
