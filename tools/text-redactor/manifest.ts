import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "text",
  icon: "eye-off",
  tags: [
    "text",
    "redact",
    "mask",
    "PII",
    "privacy",
    "email",
    "phone",
    "IP address",
  ],
  relatedGroups: ["text-cleanup"],
  relatedTools: [
    "json-redactor",
    "pdf-redactor",
    "image-redactor",
    "regex-tester-replacer",
  ],
})
