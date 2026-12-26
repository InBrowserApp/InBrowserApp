import { readDocx } from "@workspace/document-reader/docx-text"

export type Result =
  | { text: string; blob: Blob }
  | {
      error:
        | "invalid"
        | "noText"
        | "protected"
        | "resource"
        | "engineUnavailable"
    }

async function convert(file: File): Promise<Result> {
  if (!/\.(docx|docm|dotx|dotm)$/i.test(file.name))
    return { error: /\.doc$/i.test(file.name) ? "protected" : "invalid" }
  try {
    const text = await readDocx(file, "text")
    if (!text.trim()) return { error: "noText" }
    return {
      text,
      blob: new Blob([text], { type: "text/plain;charset=utf-8" }),
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : ""
    return {
      error:
        message === "protected" || message === "resource" ? message : "invalid",
    }
  }
}

self.onmessage = async ({ data }: MessageEvent<File>) => {
  self.postMessage(await convert(data))
}
