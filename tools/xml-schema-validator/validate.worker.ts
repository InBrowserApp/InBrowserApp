import { validateXmlSchema } from "./core/validate"

type Request = { xml: string; xsd: string; files: File[] }

self.onmessage = async (event: MessageEvent<Request>) => {
  const { xml, xsd, files } = event.data
  try {
    const dependencies = await Promise.all(
      files.map(async (file) => ({
        name: file.name,
        bytes: new Uint8Array(await file.arrayBuffer()),
      }))
    )
    self.postMessage(validateXmlSchema({ xml, xsd, dependencies }))
  } catch {
    self.postMessage({ kind: "failed" })
  }
}
