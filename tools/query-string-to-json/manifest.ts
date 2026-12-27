import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "web",
  secondaryCategories: ["json"],
  icon: "braces",
  relatedGroups: ["urls"],
  relatedTools: [
    "url-parser-builder",
    "url-component-encoder-decoder",
    "json-formatter",
  ],
  tags: [
    "query string to JSON",
    "JSON to query string",
    "URL parameters",
    "query params",
    "URLSearchParams",
    "form data",
    "application/x-www-form-urlencoded",
    "URL to JSON",
  ],
})
