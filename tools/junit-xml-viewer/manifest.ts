import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "developer",
  icon: "list-todo",
  tags: [
    "JUnit XML viewer",
    "test report",
    "test results",
    "CI",
    "pytest",
    "Maven Surefire",
    "Gradle",
    "JUnit report",
    "stack trace",
  ],
  relatedTools: [
    "text-log-viewer",
    "xml-to-json-converter",
    "github-actions-workflow-validator",
  ],
})
