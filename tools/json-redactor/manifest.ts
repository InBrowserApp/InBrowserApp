import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "json",
  secondaryCategories: ["text"],
  icon: "eye-off",
  tags: [
    "json",
    "redact",
    "mask fields",
    "privacy",
    "sensitive data",
    "sanitize JSON",
    "nested objects",
  ],
  relatedGroups: ["json-inspection"],
  relatedTools: [
    "text-redactor",
    "json-formatter",
    "json-repair",
    "har-sanitizer",
  ],
})
