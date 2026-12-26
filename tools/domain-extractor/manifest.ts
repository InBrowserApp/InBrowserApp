import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "web",
  secondaryCategories: ["text"],
  relatedGroups: ["urls", "text-cleanup"],
  relatedTools: [
    "url-extractor",
    "html-link-extractor",
    "url-parser-builder",
    "unicode-punycode-converter",
  ],
  icon: "globe",
  tags: [
    "domain extractor",
    "extract domains from URLs",
    "URL to domain",
    "root domain",
    "registrable domain",
    "hostname",
    "subdomains",
    "Public Suffix List",
    "eTLD+1",
  ],
})
