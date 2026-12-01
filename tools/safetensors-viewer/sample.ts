export function createSampleFile() {
  const header = {
    __metadata__: { format: "pt", description: "InBrowser.App sample model" },
    "encoder.layer.0.attention.weight": {
      dtype: "F16",
      shape: [4, 4],
      data_offsets: [0, 32],
    },
    "encoder.layer.0.attention.bias": {
      dtype: "F16",
      shape: [4],
      data_offsets: [32, 40],
    },
    "encoder.layer.0.norm.weight": {
      dtype: "BF16",
      shape: [4],
      data_offsets: [40, 48],
    },
    "classifier.weight": {
      dtype: "F32",
      shape: [2, 4],
      data_offsets: [48, 80],
    },
    "classifier.bias": {
      dtype: "F32",
      shape: [2],
      data_offsets: [80, 88],
    },
  }
  const json = JSON.stringify(header)
  const bytes = new TextEncoder().encode(
    json.padEnd(Math.ceil(json.length / 8) * 8)
  )
  const prefix = new ArrayBuffer(8)
  new DataView(prefix).setBigUint64(0, BigInt(bytes.length), true)
  return new File([prefix, bytes, new ArrayBuffer(88)], "sample.safetensors")
}
