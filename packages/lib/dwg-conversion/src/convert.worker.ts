type CadExports = {
  DwgEngine: { Convert: (data: Uint8Array) => Uint8Array<ArrayBuffer> }
}
type RuntimeModule = {
  dotnet: {
    create: () => Promise<{
      getAssemblyExports: (name: string) => Promise<CadExports>
      getConfig: () => { mainAssemblyName: string }
    }>
  }
}

const engine = "/dwg-engine/v1/dotnet.js"

// The .NET loader uses an unset onmessage to identify a standalone worker.
self.addEventListener("message", async ({ data: file }: MessageEvent<File>) => {
  try {
    const header = await file.slice(0, 6).text()
    if (!/^AC10\d\d$/.test(header)) throw new Error("Invalid DWG header")

    const { dotnet }: RuntimeModule = await import(/* @vite-ignore */ engine)
    const runtime = await dotnet.create()
    const { DwgEngine } = await runtime.getAssemblyExports(
      runtime.getConfig().mainAssemblyName
    )
    const input = new Uint8Array(await file.arrayBuffer())
    const dxf = DwgEngine.Convert(input).buffer
    self.postMessage(dxf, { transfer: [dxf] })
  } catch {
    self.postMessage(null)
  }
})
