import { convert, type Request, type Result } from "./core/timeline"

self.onmessage = async ({ data }: MessageEvent<Request>) => {
  const reply = (result: Result) => self.postMessage(result)
  if (data.file.size > 64 * 1024 * 1024) {
    reply({ error: "large" })
    return
  }
  try {
    const bytes = await data.file.arrayBuffer()
    const json: unknown = JSON.parse(
      new TextDecoder("utf-8", { fatal: true }).decode(bytes)
    )
    reply(convert(json, data))
  } catch (error) {
    reply({
      error:
        error instanceof SyntaxError || error instanceof TypeError
          ? "invalid"
          : "error",
    })
  }
}
