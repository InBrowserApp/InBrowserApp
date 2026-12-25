export type EncodeCommand =
  | { type: "start"; width: number; height: number }
  | { type: "frame"; pixels: Uint8ClampedArray<ArrayBuffer>; delay: number }
  | { type: "finish" }
