import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "spreadsheet",
  secondaryCategories: ["json"],
  icon: "at-sign",
  tags: [
    "Twitter archive to CSV",
    "X archive",
    "tweets.js",
    "tweet.js",
    "export tweets",
    "Twitter data",
    "Excel",
    "posts",
    "tweet history",
  ],
  relatedTools: [
    "csv-editor",
    "csv-column-redactor",
    "instagram-messages-to-csv",
    "json-to-csv-converter",
  ],
})
