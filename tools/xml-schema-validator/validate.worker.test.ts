import { afterEach, expect, it, vi } from "vitest"

type Request = { xml: string; xsd: string; files: File[] }

afterEach(() => vi.unstubAllGlobals())

it("loads local schema dependencies and reports a file read failure", async () => {
  const worker = {
    onmessage: (_event: MessageEvent<Request>) => Promise.resolve(),
    postMessage: vi.fn(),
  }
  vi.stubGlobal("self", worker)
  await import("./validate.worker")

  const xs = '<xs:schema xmlns:xs="http://www.w3.org/2001/XMLSchema">'
  const schema =
    xs +
    '<xs:include schemaLocation="common.xsd"/><xs:element name="root" type="t"/></xs:schema>'
  const common =
    xs +
    '<xs:simpleType name="t"><xs:restriction base="xs:string"/></xs:simpleType></xs:schema>'
  const input = (file: File) =>
    new MessageEvent("message", {
      data: { xml: "<root>text</root>", xsd: schema, files: [file] },
    })
  await worker.onmessage(input(new File([common], "common.xsd")))
  expect(worker.postMessage).toHaveBeenLastCalledWith({ kind: "valid" })

  const unreadable = new File([], "common.xsd")
  vi.spyOn(unreadable, "arrayBuffer").mockRejectedValueOnce(
    new Error("File unavailable")
  )
  await worker.onmessage(input(unreadable))
  expect(worker.postMessage).toHaveBeenLastCalledWith({ kind: "failed" })
})
