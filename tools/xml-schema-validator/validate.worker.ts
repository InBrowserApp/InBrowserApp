import type { ValidationRequest } from "./core/validate"

type Request = Omit<ValidationRequest, "dependencies"> & { files: File[] }

self.onmessage = async (event: MessageEvent<Request>) => {
  const { files, ...input } = event.data
  try {
    // libxml2 initializes asynchronously. Register the handler before loading it.
    const { validateXmlSchema } = await import("./core/validate")
    const dependencies = await Promise.all(
      files.map(async (file) => ({
        name: file.name,
        bytes: new Uint8Array(await file.arrayBuffer()),
      }))
    )
    self.postMessage(validateXmlSchema({ ...input, dependencies }))
  } catch {
    self.postMessage({ kind: "failed" })
  }
}
