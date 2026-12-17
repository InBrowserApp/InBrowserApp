import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "text",
  icon: "list-todo",
  relatedTools: [
    "online-notepad",
    "pomodoro-timer",
    "markdown-previewer",
    "printable-monthly-calendar",
  ],
  tags: [
    "online to-do list",
    "todo list",
    "checklist maker",
    "task list",
    "shopping list",
    "packing checklist",
    "Markdown checklist",
  ],
})
