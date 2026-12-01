type Owned = { delete: () => void }
type Shape = Owned & { IsNull: () => boolean }

export type CadKernel = {
  FS: {
    writeFile: (path: string, data: Uint8Array) => void
    readFile: (path: string) => Uint8Array<ArrayBuffer>
    analyzePath: (path: string) => { exists: boolean }
    unlink: (path: string) => void
  }
  IFSelect_ReturnStatus: { IFSelect_RetDone: unknown }
  STEPControl_StepModelType: { STEPControl_AsIs: unknown }
  IGESControl_Reader_1: new () => Owned & {
    ReadFile: (path: string) => unknown
    TransferRoots: () => number
    OneShape: () => Shape
  }
  STEPControl_Writer_1: new () => Owned & {
    Transfer: (shape: Shape, mode: unknown, buildGraph: boolean) => unknown
    Write: (path: string) => unknown
  }
}

export function convertIges(kernel: CadKernel, bytes: Uint8Array) {
  const { FS } = kernel
  const done = kernel.IFSelect_ReturnStatus.IFSelect_RetDone
  // Short virtual paths work with the kernel's C string bindings.
  const input = "/part.igs"
  const output = "/part.step"
  const owned: Owned[] = []
  FS.writeFile(input, bytes)

  try {
    const reader = new kernel.IGESControl_Reader_1()
    owned.push(reader)
    if (reader.ReadFile(input) !== done || reader.TransferRoots() === 0) {
      throw new Error("No transferable IGES geometry")
    }
    const shape = reader.OneShape()
    owned.push(shape)
    if (shape.IsNull()) throw new Error("Empty IGES shape")

    const writer = new kernel.STEPControl_Writer_1()
    owned.push(writer)
    if (
      writer.Transfer(
        shape,
        kernel.STEPControl_StepModelType.STEPControl_AsIs,
        true
      ) !== done ||
      writer.Write(output) !== done
    ) {
      throw new Error("Could not write STEP")
    }

    return new Blob([FS.readFile(output)], { type: "model/step" })
  } finally {
    for (const resource of owned.reverse()) resource.delete()
    FS.unlink(input)
    if (FS.analyzePath(output).exists) FS.unlink(output)
  }
}
