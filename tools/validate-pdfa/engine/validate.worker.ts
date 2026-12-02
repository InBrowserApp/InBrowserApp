import { createValidator, type Validator } from "@typfolio/verapdf-wasm"
import wasmUrl from "@typfolio/verapdf-wasm/verapdf.wasm?gzip-url"
import type { ValidationRequest, ValidationResponse } from "./protocol"
import { validatePdfa, validationError } from "./validate"
import { wasmStream } from "./wasm-stream"

let engine: Promise<Validator> | undefined

async function loadValidator() {
  const response = await fetch(wasmUrl)
  if (!response.ok || !response.body) throw new Error("veraPDF is unavailable")
  const bytes = await wasmStream(response.body)
  const wasm = await WebAssembly.compileStreaming(
    new Response(bytes, { headers: { "Content-Type": "application/wasm" } })
  )
  return createValidator({ wasm })
}

function send(message: ValidationResponse) {
  self.postMessage(message)
}

self.addEventListener(
  "message",
  async (event: MessageEvent<ValidationRequest>) => {
    const { file, selection } = event.data
    try {
      const validator = await (engine ??= loadValidator())
      send({ status: "checking" })
      const bytes = await file.arrayBuffer().catch(() => null)
      if (!bytes) {
        send({ status: "failed", error: "openError" })
        return
      }
      const report = validatePdfa(validator, new Uint8Array(bytes), selection)
      send({ status: "done", report })
    } catch (error) {
      send({ status: "failed", error: validationError(error) })
    }
  }
)
