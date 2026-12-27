import {
  readFontResources,
  type Font,
  type FontError,
} from "@workspace/pdf-reader/font-resources"

export type { Font }
export type Reply = Font[] | FontError
export async function inspect(file: File): Promise<Reply> {
  const resources = await readFontResources(file)
  if (typeof resources === "string") return resources
  for (const font of resources) delete font.program
  return resources
}
