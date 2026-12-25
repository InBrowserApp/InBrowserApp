import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "text",
  relatedGroups: ["text-cleanup"],
  relatedTools: ["email-extractor", "text-redactor", "vcard-csv-converter"],
  icon: "phone",
  tags: [
    "phone number extractor",
    "extract phone numbers from text",
    "telephone numbers",
    "mobile numbers",
    "contact list",
    "remove duplicate numbers",
    "international calling codes",
  ],
})
