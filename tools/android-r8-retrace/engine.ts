type Exports = {
  memory: WebAssembly.Memory
  prepare_input: (size: number) => number
  retrace: (mappingSize: number) => number
  result_pointer: () => number
  has_warnings: () => number
}

export async function retrace(
  bytes: ArrayBuffer,
  mapping: ArrayBuffer,
  trace: string
) {
  const { instance } = await WebAssembly.instantiate(bytes)
  const engine = instance.exports as unknown as Exports
  const stack = new TextEncoder().encode(trace)
  const pointer = engine.prepare_input(mapping.byteLength + stack.byteLength)
  const input = new Uint8Array(engine.memory.buffer)
  input.set(new Uint8Array(mapping), pointer)
  input.set(stack, pointer + mapping.byteLength)

  const length = engine.retrace(mapping.byteLength)
  if (length < 0) throw new Error("Invalid mapping")
  const output = new Uint8Array(
    engine.memory.buffer,
    engine.result_pointer(),
    length
  )
  return {
    output: new TextDecoder().decode(output),
    partial: engine.has_warnings() !== 0,
  }
}
