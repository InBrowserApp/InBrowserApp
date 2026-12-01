export function hasGifHeader(bytes: Uint8Array) {
  const header = String.fromCharCode(...bytes.subarray(0, 6))
  return header === "GIF87a" || header === "GIF89a"
}
