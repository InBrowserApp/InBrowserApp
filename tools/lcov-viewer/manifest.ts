import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "developer",
  icon: "chart-bar",
  tags: [
    "LCOV viewer",
    "lcov.info",
    "line coverage",
    "code coverage report",
    "uncovered lines",
    "Istanbul",
    "genhtml",
    "test coverage",
  ],
  relatedTools: [
    "junit-xml-viewer",
    "text-log-viewer",
    "github-actions-workflow-validator",
  ],
})
