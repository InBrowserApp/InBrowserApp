import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "developer",
  icon: "layers",
  tags: [
    "gguf",
    "ggml",
    "llama.cpp",
    "ollama",
    "model",
    "tensor",
    "metadata",
    "quantization",
    "llm",
  ],
  relatedGroups: ["file-inspection"],
  relatedTools: [
    "safetensors-viewer",
    "numpy-viewer",
    "file-checksum-verifier",
  ],
})
