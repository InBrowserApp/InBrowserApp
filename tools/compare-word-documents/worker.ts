import { compareFiles, type Result } from "./compare"

self.onmessage = async (event: MessageEvent<readonly [File, File]>) => {
  try {
    self.postMessage(await compareFiles(...event.data))
  } catch {
    self.postMessage({ kind: "failed" } satisfies Result)
  }
}
