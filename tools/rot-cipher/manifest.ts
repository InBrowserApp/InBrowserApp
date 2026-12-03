import { defineTool } from "@workspace/tool-sdk"

export const tool = defineTool({
  category: "crypto",
  icon: "lock",
  tags: ["cipher", "rot13", "rot47", "encryption", "decryption", "text"],
  relatedGroups: ["classical-ciphers"],
  relatedTools: ["base64-encoder-decoder"],
})
