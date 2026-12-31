import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "time",
  secondaryCategories: ["document"],
  icon: "cake-slice",
  relatedGroups: ["calendar-files", "vcard-contacts"],
  relatedTools: [
    "ics-calendar-viewer",
    "vcf-merger",
    "vcard-csv-converter",
    "ics-merger",
  ],
  tags: [
    "VCF to ICS",
    "birthday calendar",
    "vCard birthdays",
    "contacts to calendar",
    "BDAY",
    "iCalendar",
    "Google Calendar",
    "Apple Calendar",
    "recurring birthdays",
  ],
})
