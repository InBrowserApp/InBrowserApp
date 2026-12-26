import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "pdf",
  icon: "case-sensitive",
  relatedGroups: ["pdf-inspection"],
  relatedTools: [
    "pdf-bleed-checker",
    "pdf-info-viewer",
    "validate-pdfa",
    "pdf-text-extractor",
  ],
  tags: [
    "PDF fonts",
    "embedded fonts",
    "font subset",
    "pdffonts",
    "ToUnicode",
    "print preflight",
    "font list",
  ],
})
