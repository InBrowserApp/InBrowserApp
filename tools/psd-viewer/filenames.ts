export function fileStem(name: string, fallback: string) {
  const cleaned = name.replace(/[<>:"/\\|?*]/g, "_").trim()
  return (
    Array.from(cleaned)
      .slice(0, 60)
      .join("")
      .replace(/^[.\s]+|[.\s]+$/g, "") || fallback
  )
}

export function layerFilename(name: string, index?: number) {
  const stem = fileStem(name, "layer")
  return index === undefined
    ? `${stem}.png`
    : `${String(index + 1).padStart(3, "0")}-${stem}.png`
}
