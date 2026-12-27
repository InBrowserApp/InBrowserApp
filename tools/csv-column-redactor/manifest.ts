import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "spreadsheet",
  icon: "eye-off",
  relatedGroups: ["spreadsheet-data"],
  tags: [
    "CSV redactor",
    "CSV anonymizer",
    "mask CSV columns",
    "remove CSV columns",
    "pseudonymize data",
    "data masking",
    "redact personal information",
    "TSV",
  ],
  relatedTools: [
    "csv-editor",
    "csv-data-profiler",
    "text-redactor",
    "json-redactor",
  ],
})
