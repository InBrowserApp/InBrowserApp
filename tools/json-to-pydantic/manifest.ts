import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "json",
  icon: "braces",
  tags: [
    "JSON to Pydantic",
    "Pydantic model generator",
    "JSON to Python",
    "BaseModel",
    "FastAPI",
    "Python types",
    "Pydantic v2",
    "RootModel",
    "API response",
  ],
  relatedTools: [
    "json-schema-generator",
    "json-to-typescript-zod",
    "json-to-go-struct",
    "json-formatter",
  ],
})
