declare module "opencascade.js/dist/opencascade.wasm.js" {
  export default function initialize(options: {
    wasmBinary: Uint8Array<ArrayBuffer>
    print: (message: string) => void
    printErr: (message: string) => void
  }): Promise<import("./convert").CadKernel>
}
