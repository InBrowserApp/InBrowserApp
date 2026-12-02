// @vitest-environment jsdom

import { expect, test } from "vitest"
import example from "@tool/bpmn-viewer/example?raw"
import { readBpmnFile } from "./document"

function file(contents: string) {
  const upload = new File([contents], "process.xml")
  Object.defineProperty(upload, "arrayBuffer", {
    value: async () => new TextEncoder().encode(contents).buffer,
  })
  return upload
}

test("opens a standard BPMN file with a namespace-qualified layout", async () => {
  await expect(readBpmnFile(file(example))).resolves.toBe(example)
})

test("rejects invalid XML and BPMN models without diagram layout before replacing the active file", async () => {
  const withoutLayout =
    example.slice(0, example.indexOf("<bpmndi:BPMNDiagram")) +
    "</bpmn:definitions>"
  for (const input of ["<html />", "<definitions", withoutLayout]) {
    await expect(readBpmnFile(file(input))).rejects.toThrow(
      "Missing BPMN diagram layout"
    )
  }
})
