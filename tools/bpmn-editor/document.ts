import { decodeWebDocument } from "@workspace/web-document"

const BPMN_MODEL = "http://www.omg.org/spec/BPMN/20100524/MODEL"
const BPMN_LAYOUT = "http://www.omg.org/spec/BPMN/20100524/DI"

export async function readBpmnFile(file: File) {
  const xml = decodeWebDocument(new Uint8Array(await file.arrayBuffer()))
  const root = new DOMParser().parseFromString(
    xml,
    "application/xml"
  ).documentElement
  if (
    root.namespaceURI !== BPMN_MODEL ||
    root.localName !== "definitions" ||
    root.getElementsByTagNameNS(BPMN_LAYOUT, "BPMNPlane").length === 0
  ) {
    throw new Error("Missing BPMN diagram layout")
  }
  return xml
}
