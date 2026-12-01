import { expect, test, vi } from "vitest"
import { convertIges } from "./convert"
import type { CadKernel } from "./convert"

function fixture() {
  const done = "done"
  const files = new Map<string, Uint8Array<ArrayBuffer>>()
  const released: string[] = []
  const step = new TextEncoder().encode("ISO-10303-21;")
  const read = vi.fn(() => done)
  const write = vi.fn((path: string) => {
    files.set(path, step)
    return done
  })
  const transfer = vi.fn(() => done)
  const kernel: CadKernel = {
    FS: {
      writeFile: (path, bytes) => files.set(path, new Uint8Array(bytes)),
      readFile: (path) => files.get(path)!,
      analyzePath: (path) => ({ exists: files.has(path) }),
      unlink: (path) => files.delete(path),
    },
    IFSelect_ReturnStatus: { IFSelect_RetDone: done },
    STEPControl_StepModelType: { STEPControl_AsIs: "as-is" },
    IGESControl_Reader_1: class {
      ReadFile = read
      TransferRoots = () => 1
      OneShape = () => ({
        IsNull: () => false,
        delete: () => released.push("shape"),
      })
      delete = () => released.push("reader")
    },
    STEPControl_Writer_1: class {
      Transfer = transfer
      Write = write
      delete = () => released.push("writer")
    },
  }
  return { kernel, files, released, read, write, transfer }
}

test("transfers transferable CAD geometry using the kernel's as-is STEP mode", async () => {
  const { kernel, files, released, transfer } = fixture()
  const output = convertIges(kernel, Uint8Array.of(1, 2, 3))
  expect(output.type).toBe("model/step")
  expect(await output.text()).toBe("ISO-10303-21;")
  expect(transfer).toHaveBeenCalledWith(expect.anything(), "as-is", true)
  expect(released).toEqual(["writer", "shape", "reader"])
  expect(files.size).toBe(0)
})

test("clears incomplete output and permits a subsequent conversion", async () => {
  const { kernel, files, read, write } = fixture()
  read.mockReturnValueOnce("failed")
  expect(() => convertIges(kernel, Uint8Array.of(1))).toThrow("No transferable")
  expect(write).not.toHaveBeenCalled()
  write.mockImplementationOnce((path) => {
    files.set(path, Uint8Array.of(1))
    return "failed"
  })
  expect(() => convertIges(kernel, Uint8Array.of(2))).toThrow("Could not write")
  expect(files.size).toBe(0)
  expect(await convertIges(kernel, Uint8Array.of(3)).text()).toBe(
    "ISO-10303-21;"
  )
})
