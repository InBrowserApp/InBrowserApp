import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "spreadsheet",
  secondaryCategories: ["document"],
  icon: "minimize-2",
  tags: [
    "compress Excel",
    "xlsx compressor",
    "reduce Excel file size",
    "workbook",
    "embedded images",
    "JPEG",
    "PNG",
  ],
  relatedGroups: ["spreadsheet-data"],
  relatedTools: [
    "xlsx-viewer",
    "office-media-extractor",
    "excel-workbook-splitter",
    "image-size-compressor",
  ],
})
