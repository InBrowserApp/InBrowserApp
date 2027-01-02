import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "spreadsheet",
  secondaryCategories: ["finance"],
  icon: "receipt-text",
  tags: [
    "Amazon order history analyzer",
    "Amazon spending calculator",
    "Amazon purchases",
    "Retail.OrderHistory.1.csv",
    "Order History.csv",
    "monthly spending",
    "yearly spending",
    "Total Owed",
  ],
  relatedTools: [
    "pivot-table-generator",
    "csv-editor",
    "printable-expense-tracker",
  ],
})
