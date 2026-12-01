import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "developer",
  icon: "layers",
  tags: [
    "safetensors",
    "tensor",
    "model",
    "checkpoint",
    "lora",
    "metadata",
    "hugging-face",
    "viewer",
    "offline",
  ],
  relatedGroups: ["file-inspection"],
  relatedTools: ["file-type-detector", "hex-editor", "file-checksum-verifier"],
})
