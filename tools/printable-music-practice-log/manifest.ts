import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "music",
  secondaryCategories: ["document", "pdf"],
  icon: "file-music",
  relatedTools: [
    "metronome",
    "staff-paper-generator",
    "printable-piano-keyboard",
    "printable-weekly-schedule",
  ],
  tags: [
    "printable music practice log",
    "weekly practice chart",
    "piano practice sheet",
    "instrument practice journal",
    "band practice record",
    "practice minutes",
    "tempo goals",
    "PDF",
  ],
})
