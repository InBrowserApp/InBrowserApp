import { convertGeoJson, NoPropertiesError } from "./convert"

export type Reply =
  | ReturnType<typeof convertGeoJson>
  | "invalid"
  | "noProperties"

self.onmessage = async ({ data }: MessageEvent<File | string>) => {
  try {
    const text =
      typeof data === "string"
        ? data
        : new TextDecoder("utf-8", { fatal: true }).decode(
            await data.arrayBuffer()
          )
    self.postMessage(convertGeoJson(text) satisfies Reply)
  } catch (error) {
    self.postMessage(
      (error instanceof NoPropertiesError
        ? "noProperties"
        : "invalid") satisfies Reply
    )
  }
}
