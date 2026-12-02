import { convertGeoJson, NoPropertiesError } from "./convert"

export type Reply =
  | ReturnType<typeof convertGeoJson>
  | "invalid"
  | "noProperties"

self.onmessage = async ({ data }: MessageEvent<File | string>) => {
  try {
    self.postMessage(
      convertGeoJson(
        typeof data === "string" ? data : await data.text()
      ) satisfies Reply
    )
  } catch (error) {
    self.postMessage(
      (error instanceof NoPropertiesError
        ? "noProperties"
        : "invalid") satisfies Reply
    )
  }
}
