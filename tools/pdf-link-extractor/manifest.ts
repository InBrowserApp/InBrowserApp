import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "pdf",
  icon: "link-2",
  tags: [
    "extract links from PDF",
    "PDF hyperlinks",
    "PDF URLs",
    "external links",
    "link destinations",
    "links to CSV",
  ],
  relatedGroups: ["pdf-content-extraction", "urls"],
  relatedTools: [
    "pdf-text-extractor",
    "url-extractor",
    "html-link-extractor",
    "pdf-viewer",
  ],
})
