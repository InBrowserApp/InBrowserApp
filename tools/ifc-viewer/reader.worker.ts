import { IfcAPI, LogLevel } from "web-ifc"
import wasmUrl from "web-ifc/web-ifc.wasm?url"
import { readElement, readModel } from "./reader"
import type { WorkerRequest, WorkerResponse } from "./types"

const api = new IfcAPI()
let modelId = -1

function send(message: WorkerResponse, transfer: Transferable[] = []) {
  self.postMessage(message, { transfer })
}

self.onmessage = async ({ data }: MessageEvent<WorkerRequest>) => {
  if (data.type === "inspect") {
    try {
      send({
        type: "element",
        id: data.id,
        info: await readElement(api, modelId, data.id),
      })
    } catch {
      send({ type: "propertyError", id: data.id })
    }
    return
  }
  try {
    await api.Init(() => new URL(wasmUrl, self.location.href).href, true)
    api.SetLogLevel(LogLevel.LOG_LEVEL_OFF)
    modelId = api.OpenModel(new Uint8Array(await data.file.arrayBuffer()), {
      COORDINATE_TO_ORIGIN: true,
    })
    if (modelId >= 0) {
      const model = readModel(api, modelId)
      if (model.placements.length) {
        const buffers = Array.from(model.geometries.values()).flatMap(
          ({ vertices, indices }) => [vertices.buffer, indices.buffer]
        )
        send({ type: "model", model }, buffers)
        return
      }
    }
  } catch {
    // Report unreadable geometry through the same retry path.
  }
  send({ type: "invalid" })
}
